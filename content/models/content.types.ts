 

export interface I18nContent {
  def?: string;
  en?: string;
  fr?: string;
  es?: string;
  ar?: string;
}

export interface MenuItem {
  label: I18nContent;
  link: string;
  enabled: boolean;
  iconCss?: string; 
}
export interface FatFooterSection {
  title: I18nContent;        
  items: MenuItem[];         
  enabled: boolean;          
}

export interface FatFooter {
  sections: FatFooterSection[];  
}

export interface CallToAction {
  name: string;
  text: I18nContent;
  url: string;
}

export interface Testimonial {
  name: string;
  role: string;
  content: I18nContent;
}
export type Renderer = 
  | "hero"                   
  | "features"
  | "cards"
  | "thmbnail"               
  | "about"                  
  | "services"               
  | "products"               
  | "pricing"
    "use-cases"
    "statssection";           


export interface Visual {
    type: 'image' | 'video'   ;
    url?: string ;
    preview?: string;
}
export interface Section {
  imageUrl: string;
  targetDate?: any;
  name: string;
  label?: I18nContent;
  enabled?: boolean;
  renderAs?: Renderer;
  supportRenderer?: Renderer [];
  title: I18nContent;
  subtitle?: I18nContent;
  content?: I18nContent;
  description?: I18nContent;
  summary?: I18nContent;
  callToActions?: CallToAction[];
  linkedArticles?: string[];
  testimonials?: Testimonial[];
  subsections?: Section[];
  visual?: Visual; 
  icon?: string;
  
}
export interface NavBarContent {
  logo: {text: string, url: string};
  sections ?: Section[];
  enableGlobaleSearch?: boolean;
  enableSignin?: boolean;
  showTryCA?: boolean;
  showPortfolio?: boolean;
  
}
export interface Media {
  url: string;
  altText: I18nContent;
  caption?: I18nContent;
  type: "image" | "video";
}

export interface Author {
  id: string;
  name: string;
  bio?: I18nContent;
  avatarUrl?: string;
}

export interface SEO {
  metaTitle: I18nContent;
  metaDescription: I18nContent;
  keywords?: string[];
  slug: string;
  canonicalUrl?: string;
}

export interface Article {
  id: string;
  title: I18nContent;
  subtitle?: I18nContent;
  content: I18nContent;
  excerpt?: I18nContent;
  author: Author;
  publishDate: Date;
  lastUpdated?: Date;
  media?: Media[];
  relatedArticles?: string[];
  categories?: string[];
  tags?: string[];
  seo: SEO;
}
