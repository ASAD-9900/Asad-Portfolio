import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {title:'Asad — SEO portfolio',description:'Explore Asad’s SEO portfolio of technical audits, keyword research and content strategy briefs.',robots:{index:true,follow:true}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
