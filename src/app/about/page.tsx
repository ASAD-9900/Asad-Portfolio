import type {Metadata} from 'next';
import Portfolio from '../../components/Portfolio';
export const metadata:Metadata={title:'About Asad — Creative portfolio',description:'The person behind the portfolio: visual identities, digital experiences, and creative experiments.'};
export default function About(){return <Portfolio initialView="About"/>}
