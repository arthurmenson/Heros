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
