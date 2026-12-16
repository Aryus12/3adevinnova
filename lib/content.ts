import { db } from './db';
export const sections = {
 testimonials:{label:'Témoignages',table:'testimonials',fields:['name','role','company','quote','avatar_url'],columns:['name','role','company','quote','avatar_url']},
 projects:{label:'Réalisations',table:'projects',fields:['title','slug','category','summary','description','image_url','project_url','technologies','is_featured','is_published'],columns:['title','slug','category','summary','description','image_url','project_url','technologies','is_featured','is_published']},
 news:{label:'Actualités',table:'news',fields:['title','slug','excerpt','content','cover_url','published_at','is_published'],columns:['title','slug','excerpt','content','cover_url','published_at','is_published']},
 careers:{label:'Carrières',table:'careers',fields:['title','slug','department','location','contract_type','description','requirements','is_published','expires_at'],columns:['title','slug','department','location','contract_type','description','requirements','is_published','expires_at']}
} as const;
export type Section=keyof typeof sections;
export function validSection(s:string):s is Section{return s in sections}
export async function getPublished(section:Section){const t=sections[section].table;return (await db.query(`SELECT * FROM ${t} WHERE is_published=true ORDER BY created_at DESC`)).rows;}
