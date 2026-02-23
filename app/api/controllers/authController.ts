import bcryptjs from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { NextResponse } from 'next/server';
import { createUser, findUserByEmail } from '../dbconnect/user-model';

const ERPNEXT_URL = process.env.ERPNEXT_URL || 'http://localhost:8080';

// Fonction pour normaliser les cookies ERPnext
function setERPNextCookies(response: NextResponse, cookies: string[]) {
  cookies.forEach(cookie => {
    let fixed = cookie
      .replace(/domain=[^;]+/i, 'domain=localhost')
      .replace(/path=[^;]+/i, 'path=/')
      .replace(/samesite=[^;]+/i, 'SameSite=Lax')
      .replace(/secure;?/i, '');
    if (!fixed.includes('domain=')) fixed += '; domain=localhost';
    if (!fixed.includes('path=')) fixed += '; path=/';
    if (!fixed.includes('SameSite=')) fixed += '; SameSite=Lax';
    response.headers.append('Set-Cookie', fixed);
  });
}

async function createERPNextUser(userData: { email: string; first_name: string; last_name: string; password: string; company: string }) {
  console.log('=== createERPNextUser start ===', { email: userData.email, company: userData.company });
  try {
    // 1. Login admin avec les identifiants du .env
    const adminAuth = await fetch(`${ERPNEXT_URL}/api/method/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        usr: process.env.ERPNEXT_ADMIN_USER,
        pwd: process.env.ERPNEXT_ADMIN_PASSWORD
      })
    });
    if (!adminAuth.ok) {
      const errText = await adminAuth.text();
      console.error('Admin login failed:', adminAuth.status, errText);
      throw new Error('Admin login failed');
    }
    const adminCookies = adminAuth.headers.getSetCookie().join('; ');
    console.log('Admin logged in, cookies:', adminCookies);

    // 2. Vérifier/créer compagnie
    const checkCompany = await fetch(
      `${ERPNEXT_URL}/api/resource/Company?filters=[["company_name","=","${encodeURIComponent(userData.company)}"]]`,
      { headers: { Cookie: adminCookies } }
    );
    const companyData = await checkCompany.json();
    console.log('Company check:', companyData);
    if (!companyData.data || companyData.data.length === 0) {
      console.log('Création compagnie...');
    const createComp = await fetch(`${ERPNEXT_URL}/api/resource/Company`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: adminCookies },
        body: JSON.stringify({ 
            company_name: userData.company,
            default_currency: "USD",        // ← AJOUTEZ CECI
            country: "United States"         // ← Optionnel mais conseillé
        })
    });
      if (!createComp.ok) {
        const err = await createComp.text();
        console.error('Erreur création compagnie:', err);
      } else {
        console.log('Compagnie créée');
      }
    }

    // 3. Créer utilisateur avec rôle Desk User
    console.log('Création utilisateur...');
    const createRes = await fetch(`${ERPNEXT_URL}/api/resource/User`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: adminCookies },
      body: JSON.stringify({
        email: userData.email,
        first_name: userData.first_name,
        last_name: userData.last_name,
        enabled: 1,
        send_welcome_email: 0,
        new_password: userData.password,
        default_company: userData.company,
      roles: [
  { role: "Desk User" },
    { role: "Sales User" },
    { role: "Sales Manager" },
    { role: "Purchase User" },
    { role: "Purchase Manager" },
    { role: "Stock User" },
    { role: "Stock Manager" },
    { role: "Accounts User" },
    { role: "Accounts Manager" },
    { role: "Manufacturing User" },
    { role: "Manufacturing Manager" },
    { role: "Projects User" },
    { role: "Projects Manager" },
    { role: "HR User" },
    { role: "Support Team" },
    { role: "Employee" }
]
      })
    });
    if (!createRes.ok) {
      const err = await createRes.text();
      console.error('Erreur création utilisateur:', err);
      throw new Error(err);
    }
    const data = await createRes.json();
    console.log('Utilisateur ERPnext créé:', data);
    return true;
  } catch (error) {
    console.error('ERPnext creation error:', error);
    return false;
  }
}

export const signup = async (req: Request) => {
  try {
    const { username, email, password, companyName, occupation } = await req.json();
    console.log('Signup request:', { username, email, companyName });

    if (!username || !email || !password || !companyName) {
      return NextResponse.json({ message: 'Champs manquants' }, { status: 400 });
    }

    const existing = await findUserByEmail(email);
    if (existing) return NextResponse.json({ message: 'Email déjà utilisé' }, { status: 400 });

    const hashedPassword = bcryptjs.hashSync(password, 10);
    const newUser = await createUser({ username, email, password: hashedPassword, companyName, occupation });

    // Création dans ERPnext
    const erpCreated = await createERPNextUser({
      email,
      first_name: username.split(' ')[0] || username,
      last_name: username.split(' ').slice(1).join(' ') || 'User',
      password,
      company: companyName
    });

    let erpCookies: string[] = [];
    if (erpCreated) {
      console.log('Tentative de login utilisateur dans ERPnext...');
      const loginRes = await fetch(`${ERPNEXT_URL}/api/method/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ usr: email, pwd: password })
      });
      if (loginRes.ok) {
        erpCookies = loginRes.headers.getSetCookie();
        console.log('Login ERPnext réussi, cookies reçus:', erpCookies);
      } else {
        const errText = await loginRes.text();
        console.log('Login ERPnext échoué:', loginRes.status, errText);
      }
    } else {
      console.log('Création ERPnext échouée, pas de tentative de login');
    }

    const token = jwt.sign({ id: newUser.id }, process.env.JWT_SECRET!, { expiresIn: '7d' });
    const response = NextResponse.json({
      message: 'Inscription réussie',
      redirectTo: `${ERPNEXT_URL}/app`,
      success: true
    }, { status: 201 });

    response.cookies.set('access_token', token, { httpOnly: true, path: '/', maxAge: 60*60*24*7 });
    if (erpCookies.length > 0) {
      setERPNextCookies(response, erpCookies);
    } else {
      console.warn('Aucun cookie ERPnext à définir');
    }

    return response;
  } catch (error: any) {
    console.error('signup error:', error);
    return NextResponse.json({ message: 'Erreur inscription', error: error.message }, { status: 500 });
  }
};

export const signin = async (req: Request) => {
  try {
    const { email, password } = await req.json();
    const user = await findUserByEmail(email);
    if (!user) return NextResponse.json({ message: 'Utilisateur introuvable' }, { status: 404 });
    if (!bcryptjs.compareSync(password, user.password)) {
      return NextResponse.json({ message: 'Mot de passe incorrect' }, { status: 401 });
    }

    let erpCookies: string[] = [];

    // 1. Première tentative de connexion ERPnext
    let loginRes = await fetch(`${ERPNEXT_URL}/api/method/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ usr: email, pwd: password })
    });

    if (loginRes.ok) {
      erpCookies = loginRes.headers.getSetCookie();
      console.log('ERPnext login réussi dès la première tentative');
    } else {
      console.log('Premier login ERPnext échoué, status:', loginRes.status);
      // 2. Vérifier si l'utilisateur existe déjà dans ERPnext (avec admin)
      const adminAuthRes = await fetch(`${ERPNEXT_URL}/api/method/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          usr: process.env.ERPNEXT_ADMIN_USER,
          pwd: process.env.ERPNEXT_ADMIN_PASSWORD
        })
      });
      if (!adminAuthRes.ok) {
        console.error('Impossible de s\'authentifier en tant qu\'admin ERPnext');
      } else {
        const adminCookies = adminAuthRes.headers.getSetCookie().join('; ');
        // Chercher l'utilisateur par email
        const checkUserRes = await fetch(
          `${ERPNEXT_URL}/api/resource/User?filters=[["email","=","${email}"]]`,
          { headers: { Cookie: adminCookies } }
        );
        const userData = await checkUserRes.json();
        const userExists = userData.data && userData.data.length > 0;

        if (userExists) {
          console.log('L\'utilisateur existe dans ERPnext mais le login a échoué → mot de passe incorrect ?');
          return NextResponse.json({ message: 'Mot de passe incorrect pour ERPnext.' }, { status: 401 });
        } else {
          // L'utilisateur n'existe pas → on le crée
          console.log('Utilisateur inexistant dans ERPnext, création...');
          const created = await createERPNextUser({
            email,
            first_name: user.username.split(' ')[0] || user.username,
            last_name: user.username.split(' ').slice(1).join(' ') || 'User',
            password,
            company: user.companyName
          });
          if (created) {
            // Retenter le login
            const retryRes = await fetch(`${ERPNEXT_URL}/api/method/login`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ usr: email, pwd: password })
            });
            if (retryRes.ok) {
              erpCookies = retryRes.headers.getSetCookie();
              console.log('Login ERPnext réussi après création');
            } else {
              console.log('Échec du login même après création');
            }
          }
        }
      }
    }

    // 3. Génération du token JWT local
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET!, { expiresIn: '7d' });
    const response = NextResponse.json({
      message: 'Connexion réussie',
      redirectTo: `${ERPNEXT_URL}/app`,
      success: true
    }, { status: 200 });

    response.cookies.set('access_token', token, { httpOnly: true, path: '/', maxAge: 60*60*24*7 });
    if (erpCookies.length > 0) {
      setERPNextCookies(response, erpCookies);
    } else {
      console.warn('Aucun cookie ERPnext défini, l\'utilisateur devra peut-être se reconnecter manuellement');
    }

    return response;
  } catch (error: any) {
    console.error('signin error:', error);
    return NextResponse.json({ message: 'Erreur connexion', error: error.message }, { status: 500 });
  }
};