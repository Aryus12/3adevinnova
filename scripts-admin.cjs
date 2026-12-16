require('@next/env').loadEnvConfig(process.cwd());
const bcrypt=require('bcryptjs');
const {Pool}=require('pg');
(async()=>{
  if(!process.env.DATABASE_URL){console.error('DATABASE_URL manquant. Vérifiez votre fichier .env.local.');process.exit(1)}
  const [,,name,email,password]=process.argv;
  if(!name||!email||!password||password.length<12){console.error('Usage: npm run admin:create -- "Nom complet" admin@3adev.com "MotDePasseSolideDe12CaracteresMinimum"');process.exit(1)}
  const db=new Pool({connectionString:process.env.DATABASE_URL,ssl:{rejectUnauthorized:false},max:1});
  try {
    const hash=await bcrypt.hash(password,12);
    await db.query('INSERT INTO admins(name,email,password_hash) VALUES($1,$2,$3) ON CONFLICT(email) DO UPDATE SET name=EXCLUDED.name,password_hash=EXCLUDED.password_hash',[name.trim(),email.trim().toLowerCase(),hash]);
    console.log('Administrateur créé/mis à jour :',email.trim().toLowerCase());
  } finally { await db.end(); }
})().catch(e=>{console.error('Échec de création de l’administrateur :',e.message);process.exit(1)});
