import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
const key = new TextEncoder().encode(process.env.AUTH_SECRET || 'development-only-change-this-secret-now');
export async function createSession(admin:{id:number;name:string;email:string}) { const token=await new SignJWT(admin).setProtectedHeader({alg:'HS256'}).setIssuedAt().setExpirationTime('8h').sign(key); (await cookies()).set('3adev_session',token,{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax',path:'/',maxAge:8*60*60}); }
export async function getSession(){try{const token=(await cookies()).get('3adev_session')?.value;if(!token)return null;const {payload}=await jwtVerify(token,key);return payload as {id:number;name:string;email:string};}catch{return null}}
export async function clearSession(){(await cookies()).delete('3adev_session')}
