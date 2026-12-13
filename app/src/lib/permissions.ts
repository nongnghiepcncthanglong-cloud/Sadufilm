import { auth } from './auth';
export async function requireRole(...roles:string[]) { const s=await auth(); if(!s?.user || !roles.includes((s.user as {role?:string}).role ?? '')) throw new Error('FORBIDDEN'); return s; }
