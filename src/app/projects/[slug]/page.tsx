import {projects} from '../../../content/projects';
import {notFound} from 'next/navigation';
import Link from 'next/link';
import GroceryCase from '../../../components/GroceryCase';
export function generateStaticParams(){return projects.map(p=>({slug:p.id}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=projects.find(p=>p.id===slug);return {title:p?`${p.title.replace('\n',' ')} — Asad SEO portfolio`:'Project not found',description:p?.brief,robots:{index:p?.id==='forma',follow:true}}}
export default async function ProjectPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=projects.find(p=>p.id===slug);if(!p)notFound();if(p.id==='forma')return <GroceryCase/>;return <main className="standalone"><Link href="/">↖ Back to work</Link><p>DEMO PROJECT — FICTIONAL BRIEF</p><h1>{p.title}</h1><p>{p.subtitle}</p><img className="case-art" src={`/images/project-${p.id}.webp`} alt={`${p.title} fictional ${p.kind} artwork`} width="512" height="512"/><h2>The idea</h2><p>{p.brief}</p><Link href="/">Explore the portfolio ↗</Link></main>}
