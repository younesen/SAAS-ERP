// app/api/utils/dbConnect.ts - VERSION À VÉRIFIER

import { Pool } from 'pg';

const dbConnect = async () => {
  const connectionString = process.env.DATABASE_URL;
  
  if (!connectionString) {
    throw new Error('DATABASE_URL is not defined in environment variables');
  }

  console.log('Connecting to PostgreSQL...');

  const pool = new Pool({
    connectionString,
    ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
  });

  // Tester la connexion
  try {
    const client = await pool.connect();
    console.log('✅ PostgreSQL connected successfully');
    client.release();
  } catch (error) {
    console.error('❌ PostgreSQL connection failed:', error);
    throw error;
  }

  return pool; // Retourne le pool, PAS une connexion
};

export default dbConnect;