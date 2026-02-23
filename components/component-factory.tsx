import { Section } from '../content/models/content.types';
import Features from './features';
import Pricing from '../components/pricing';
import Hero from './hero'; 


 
const sectionComponents: Record<string, React.FC<{ section: Section }>> = {
  features: Features,
  pricing: Pricing,
  hero: Hero,
  
  
 
};


export function BuildSection({ section }: { section: Section }) {
  console.log("buildSection", section);
 
  const SectionComponent = sectionComponents[section.renderAs]; 
  if (SectionComponent) {
    return <SectionComponent section={section} />;
  } 
}
 