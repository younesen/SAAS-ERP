// app/page.jsx
import NavBar from '../components/navbar';
import Footer from '../components/footer'; 
import { getMainPageContent } from '../content/enterprizy-doc/imports'; 
import { cookies, headers } from 'next/headers';
import { BuildSection } from '../components/component-factory';
import styles from './Styles/global.module.scss';   

 
 
export default function Home() {
  const headersList = headers() 
 
  const userLang = headersList.get("Accept-Language") || 'en';  

  const content = getMainPageContent(userLang);   
  return (
    <div className={styles["app-body"]}>  
      {/* Navigation */} 
      <NavBar sections={content.sections} />
      {/* Sections */} 
      {content.sections.map(section=> <BuildSection key={section.name} section={section}></BuildSection>)}
      {/* Footer */} 
    
      <Footer fatFooter={content.footer} />
    </div>
  );
}


 