// Header Types
export interface MarqueeItem {
  Image: {
    url: string;
  };
  Text: string;
}

export interface HeaderLink {
  Href: string;
  Text: string;
}

export interface HeaderProps {
  Marquee?: MarqueeItem[];
  LogoHref?: string;
  LogoText: string;
  Links: HeaderLink[];
  ActionButtonHref?: string;
  ActionButton: string;
}

// Footer Types
export interface FAQItem {
  Question: string;
  Answer: string;
}

export interface SocialMediaIcon {
  name: string;
  url: string;
}

export interface SocialMediaItem {
  Href?: string;
  Icon: SocialMediaIcon;
}

export interface FooterLinkItem {
  href?: string;
  text: string;
}

export interface FooterLinkSection {
  title: string;
  items: FooterLinkItem[];
}

export interface FooterProps {
  Links: FooterLinkSection[];
  Medias: SocialMediaItem[];
  Faqs: FAQItem[];
}

export interface FooterFormData {
  title: string;
  desc: string;
}

export interface Image {
  id?: string;
  documentId?: string;
  url: string;
  src?: string;
  alternativeText: string;
  width?: number;
  height?: number;
}

export type ComponentType = "block.sermoreline";

interface Base<T extends ComponentType> {
  __component: T;
  id: string;
  createdAt: string;
  updatedAt: string;
}

export interface SermoreLine extends Base<"block.sermoreline">, SermorelineProps {}

export type Component = SermoreLine;

export interface DynamicData {
  data: {
    blocks: Component[];
  };
}

// Common Types
export interface ButtonLink {
  href: string;
  text: string;
  target?: string;
}

export interface SocialProof {
  icon?: string;
  text: string;
  type?: "star" | "dot";
}

export interface Badge {
  text: string;
  color?: string;
  bgColor?: string;
}

// Home Components Types
export interface CellularProps {
  badge?: Badge;
  title?: string;
  description?: string;
  bulletPoints?: string[];
  primaryButton?: ButtonLink;
  secondaryButton?: ButtonLink;
  socialProof?: SocialProof[];
  disclaimer?: string;
  image?: {
    url: string;
    alt: string;
    width?: number;
    height?: number;
  };
}

export interface ConfidenceProps {
  title?: string;
  description?: string;
  badge?: {
    icon?: string;
    text: string;
  };
  images?: Array<{
    url: string;
    alt: string;
    width?: number;
    height?: number;
    label?: string;
  }>;
  bulletPoints?: string[];
  primaryButton?: ButtonLink;
  secondaryButton?: ButtonLink;
  socialProof?: SocialProof[];
  disclaimer?: string;
}

export interface CustomerSaysProps {
  title?: string;
  cards?: Array<{
    img: string;
    name: string;
    text: string;
  }>;
  bottomImage?: {
    url: string;
    alt: string;
    width?: number;
    height?: number;
  };
}

export interface ProductsProps {
  mainProducts?: Array<{
    title: string;
    subtitle?: string;
    media: {
      type: "video" | "image";
      url: string;
      alt?: string;
    };
    button?: ButtonLink;
  }>;
  productCards?: Array<{
    img: string;
    imgAlt: string;
    title: string;
    hover?: string;
    href: string;
  }>;
}

export interface WeightLossProps {
  badge?: Badge;
  title?: string;
  description?: string;
  bulletPoints?: string[];
  primaryButton?: ButtonLink;
  secondaryButton?: ButtonLink;
  socialProof?: SocialProof[];
  disclaimer?: string;
  insuranceCheck?: {
    icon?: string;
    title: string;
    description: string;
  };
  mobileImage?: {
    url: string;
    alt: string;
    width?: number;
    height?: number;
  };
  desktopImage?: {
    url: string;
    alt: string;
    width?: number;
    height?: number;
  };
}

export interface SermorelineProps {
  badge?: Badge;
  title?: string;
  mobileTitle?: string;
  description?: string;
  bulletPoints?: string[];
  mobileBulletPoints?: string[];
  primaryButton?: ButtonLink;
  secondaryButton?: ButtonLink;
  socialProof?: SocialProof[];
  disclaimer?: string;
  logo?: {
    url: string;
    alt: string;
    width?: number;
    height?: number;
  };
  mobileImage?: {
    url: string;
    alt: string;
    width?: number;
    height?: number;
  };
  desktopImage?: {
    url: string;
    alt: string;
    width?: number;
    height?: number;
  };
}

export interface OurSolutionsProps {
  title?: string;
  description?: string;
  mobileCards?: Array<{
    title: string;
    text: string;
    img: string;
    buttonBg?: string;
    buttonBorder?: string;
  }>;
  desktopCards?: Array<{
    title: string;
    text: string;
    img: string;
    buttonBg?: string;
    buttonBorder?: string;
  }>;
  bottomSection?: {
    badge?: Badge;
    title?: string;
    description?: string;
    primaryButton?: ButtonLink;
    secondaryButton?: ButtonLink;
    image?: {
      url: string;
      alt: string;
      width?: number;
      height?: number;
    };
  };
}

export interface MedicalTeamProps {
  title?: string;
  description?: string;
  doctors?: Array<{
    img: string;
    name: string;
    title: string;
    desc: string;
  }>;
  badges?: Array<{
    url: string;
    alt: string;
    width?: number;
    height?: number;
  }>;
  sponsors?: Array<{
    url: string;
    alt: string;
    width?: number;
    height?: number;
  }>;
}

export interface DesktopOnlyProps {
  topImage?: {
    url: string;
    alt: string;
    width?: number;
    height?: number;
  };
  firstSection?: {
    title?: string;
    description?: string;
    bulletPoints?: string[];
    socialProof?: SocialProof;
    buttonText?: string;
    note?: string;
    limitedText?: string;
    images?: Array<{
      url: string;
      alt: string;
      width?: number;
      height?: number;
    }>;
  };
  secondSection?: {
    badge?: Badge;
    title?: string;
    description?: string;
    quote?: {
      text: string;
      author: string;
    };
    primaryButton?: ButtonLink;
    secondaryButton?: ButtonLink;
    socialProof?: SocialProof[];
    image?: {
      url: string;
      alt: string;
      width?: number;
      height?: number;
    };
  };
}

export interface MobileOnlyProps {
  bmiSection?: {
    title?: string;
    description?: string;
  };
  weightLossCard?: {
    title?: string;
    subtitle?: string;
    image?: {
      url: string;
      alt: string;
      width?: number;
      height?: number;
    };
    button?: ButtonLink;
    note?: string;
    watermark?: {
      url: string;
      alt: string;
      width?: number;
      height?: number;
    };
  };
  testimonial?: {
    brand?: string;
    text?: string;
    author?: {
      name: string;
      image?: string;
      role?: string;
    };
  };
}

export interface HowItWorksMobileProps {
  title?: string;
  steps?: Array<{
    num: number;
    title: string;
    desc: string;
  }>;
  button?: ButtonLink;
}

export interface MobilePersonalSolutionsProps {
  logo?: {
    url: string;
    alt: string;
    width?: number;
    height?: number;
  };
  title?: string;
  products?: Array<{
    id: number;
    title: string;
    sub: string;
    href: string;
  }>;
}

export interface RechargeMobileProps {
  logo?: {
    url: string;
    alt: string;
    width?: number;
    height?: number;
  };
  title?: string;
  subtitle?: string;
  description?: string;
  image?: {
    url: string;
    alt: string;
    width?: number;
    height?: number;
  };
  bulletPoints?: string[];
  primaryButton?: ButtonLink;
  secondaryButton?: ButtonLink;
}

export interface Pt141Props {
  badge?: Badge;
  title?: string;
  mobileTitle?: string;
  description?: string;
  bulletPoints?: string[];
  primaryButton?: ButtonLink;
  secondaryButton?: ButtonLink & {
    mobileText?: string;
    desktopText?: string;
  };
  socialProof?: SocialProof[];
  disclaimer?: string;
  image?: {
    url: string;
    alt: string;
    width?: number;
    height?: number;
  };
}

// Hair Regrowth Types
export interface HairRegrowthFirstProps {
  title?: string;
  description?: string;
  button?: ButtonLink;
  mobileImage?: {
    url: string;
    alt: string;
    width?: number;
    height?: number;
  };
  desktopImage?: {
    url: string;
    alt: string;
    width?: number;
    height?: number;
  };
}

// Men ED Types
export interface MenEDConfidenceProps {
  title?: string;
  description?: string;
  button?: ButtonLink;
  images?: Array<{
    url: string;
    alt: string;
    width?: number;
    height?: number;
    label?: string;
  }>;
}

// Skin Care Types
export interface SkinCareFirstProps {
  title?: string;
  description?: string;
  disclaimer?: string;
  button?: ButtonLink;
  mobileImage?: {
    url: string;
    alt: string;
    width?: number;
    height?: number;
  };
  desktopImage?: {
    url: string;
    alt: string;
    width?: number;
    height?: number;
  };
}

// Weight Loss Types
export interface WeightLossFirstProps {
  title?: string;
  bulletPoints?: string[];
  disclaimer?: string;
  clinicalNote?: string;
  primaryButton?: ButtonLink;
  secondaryButton?: ButtonLink;
  mobileImage?: {
    url: string;
    alt: string;
    width?: number;
    height?: number;
  };
  desktopImage?: {
    url: string;
    alt: string;
    width?: number;
    height?: number;
  };
}
