import fs from 'node:fs/promises'; import path from 'node:path';
const root=process.env.STORAGE_LOCAL_PATH || path.join(process.cwd(),'storage');
export function safeKey(key:string){ const clean=path.normalize(key).replace(/^([/\\]|\.\.[/\\])+/,''); if(clean.includes('..'))throw new Error('Invalid path'); return clean; }
export async function saveLocal(key:string,data:Buffer){const target=path.join(root,safeKey(key));await fs.mkdir(path.dirname(target),{recursive:true});await fs.writeFile(target,data);return target;}
export async function localPath(key:string){return path.join(root,safeKey(key));}
