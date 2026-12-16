import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { db } from '@/lib/db';
import { createSession } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Identifiants requis' },
        { status: 400 }
      );
    }

    const result = await db.query(
      'SELECT id, name, email, password_hash FROM admins WHERE lower(email) = lower($1)',
      [email]
    );

    const admin = result.rows[0];

    if (
      !admin ||
      !(await bcrypt.compare(password, admin.password_hash))
    ) {
      return NextResponse.json(
        { error: 'Adresse e-mail ou mot de passe incorrect.' },
        { status: 401 }
      );
    }

    await createSession({
      id: admin.id,
      name: admin.name,
      email: admin.email
    });

    await db.query(
      'UPDATE admins SET last_login = now() WHERE id = $1',
      [admin.id]
    );

    return NextResponse.json({ ok: true });

  } catch (error) {
    console.error('AUTH LOGIN ERROR:', error);

    return NextResponse.json(
      {
        error: 'Connexion indisponible. Vérifiez la base de données.'
      },
      { status: 500 }
    );
  }
}