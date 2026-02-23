// app/api/dbconnect/user-model.ts - VERSION CORRIGÉE

import dbConnect from '../utils/dbConnect';

export const createUser = async (userData: any) => {
  const pool = await dbConnect();
  const { username, email, password, companyName, occupation } = userData;

  console.log('createUser received:', { 
    username, 
    email, 
    password: password ? '[HIDDEN]' : undefined,
    companyName, 
    occupation 
  });

  // Vérification des champs requis
  if (!username || !email || !password || companyName === undefined) {
    throw new Error('One or more required fields are missing or undefined.');
  }

  // Pour PostgreSQL, on utilise $1, $2, etc. PAS ?
  const sql = `
    INSERT INTO users (username, email, password, companyName, occupation, createdat, updatedat)
    VALUES ($1, $2, $3, $4, $5, NOW(), NOW())
    RETURNING id, username, email, companyName
  `;

  try {
    const values = [
      String(username),
      String(email),
      String(password),
      companyName ? String(companyName) : null,
      occupation ? String(occupation) : null
    ];

    console.log('Executing SQL with values:', {
      username: values[0],
      email: values[1],
      password: '[HIDDEN]',
      companyName: values[3],
      occupation: values[4]
    });

    // IMPORTANT: Pour PostgreSQL, on utilise query(), PAS execute()
    const result = await pool.query(sql, values);
    
    console.log('User created in DB:', result.rows[0]);
    return result.rows[0];
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
};

export const findUserByEmail = async (email: string) => {
  const pool = await dbConnect();
  
  // Pour PostgreSQL, on utilise $1, PAS ?
  const sql = `SELECT * FROM users WHERE email = $1`;
  
  try {
    // IMPORTANT: Pour PostgreSQL, on utilise query(), PAS execute()
    const result = await pool.query(sql, [email]);
    
    console.log('findUserByEmail result:', result.rows[0] ? 'User found' : 'User not found');
    return result.rows[0] || null;
  } catch (error) {
    console.error('Error finding user by email:', error);
    throw error;
  }
};

// Optionnel: si vous voulez mettre à jour l'utilisateur
export const updateUser = async (userId: number, updateData: any) => {
  const pool = await dbConnect();
  
  // Construction dynamique de la requête UPDATE
  const fields = [];
  const values = [];
  let index = 1;

  for (const [key, value] of Object.entries(updateData)) {
    if (value !== undefined) {
      fields.push(`${key} = $${index}`);
      values.push(value);
      index++;
    }
  }

  if (fields.length === 0) {
    throw new Error('No fields to update');
  }

  values.push(userId);
  const sql = `UPDATE users SET ${fields.join(', ')}, updatedat = NOW() WHERE id = $${index} RETURNING *`;

  try {
    const result = await pool.query(sql, values);
    return result.rows[0];
  } catch (error) {
    console.error('Error updating user:', error);
    throw error;
  }
};