import type {Metadata} from 'next';
import Portfolio from '../../components/Portfolio';
export const metadata:Metadata={title:'About Asad — SEO portfolio',description:'Asad’s approach to keyword research, technical SEO and planning content around search intent.'};
export default function About(){return <Portfolio initialView="About"/>}
