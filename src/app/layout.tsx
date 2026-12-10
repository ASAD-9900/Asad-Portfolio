import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {title:'Asad — Independent creative portfolio',description:'A collection of visual identities, digital experiences, and creative experiments by Asad.',robots:{index:false,follow:true}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
