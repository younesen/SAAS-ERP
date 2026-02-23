import { NextResponse } from 'next/server';
import dbConnect from '../utils/dbConnect';
import { signup, signin, signOut , googleSignin} from '../controllers/authController';


export async function POST(req: Request) {
  try {
    await dbConnect(); 
    const result = await signup(req);
    return result; 
  } catch (error) {
    console.error('Error during signup:', error);
    return NextResponse.json({ message: 'Server error during signup.' }, { status: 500 });
  }
}


export async function PATCH(req: Request) {
  try {
    await dbConnect(); 
    const result = await signin(req); 
    return result;
  } catch (error) {
    console.error('Error during signin:', error);
    return NextResponse.json({ message: 'Server error during signin.' }, { status: 500 });
  }
}
 

export async function DELETE(req: Request) {
  try {
    await dbConnect(); 
    const result = await signOut(req);  
    return result; 
  } catch (error) {
    console.error('Error during signout:', error);
    return NextResponse.json({ message: 'Server error during signout.' }, { status: 500 });
  }
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  if (url.searchParams.get('provider') === 'google') {
    return googleSignin();
  }
  return NextResponse.json({ message: 'Unsupported provider' }, { status: 400 });
}