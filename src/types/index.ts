import { CustomerReviewsProps } from "@/components/system/CustomerReviews";
import { FaqsProps } from "@/components/system/Faqs";
import { HeroProps } from "@/components/system/Hero";
import { Hero2Props } from "@/components/system/Hero2";
import { HighlightedFeaturesProps } from "@/components/system/HighlightedFeatures";
import { HighlightedProductProps } from "@/components/system/HighlightedProduct";
import { HowitWorksProps } from "@/components/system/HowItWorks";
import { HowItWorks2Props } from "@/components/system/HowItWorks2";
import { ImageWithFeaturesProps } from "@/components/system/ImageWithFeatures";
import { IngredientsProps } from "@/components/system/Ingredients";
import { ResultsProps } from "@/components/system/Results";
import { SectionContentProps } from "@/components/system/SectionContent";
import { ShowcaseProps } from "@/components/system/Showcase";
import { SubscribeFormProps } from "@/components/system/SubscribeForm";
import { SuccessStoriesProps } from "@/components/system/SuccessStories";
import { CustomerSaysProps } from "@/components/system/CustomerSays";
import { HeroAnimatedPhrasesProps } from "@/components/system/HeroAnimatedPhrases";
import { MedicalTeamProps } from "@/components/system/MedicalTeam";
import { MobileBMIProps } from "@/components/system/MobileBMI";
import { OurSolutionsProps } from "@/components/system/OurSolutions";
import { PersonalSolutionsProps } from "@/components/system/PersonalSolutions";
import { RechargeMobileProps } from "@/components/system/RechargeMobile";
import { TestimonialsProps } from "@/components/system/Testimonials";
import { TransformProps } from "@/components/system/Transform";
import { ConsultationProcessProps } from "@/components/system/ConsultationProcess";
import { FaqsInlineProps } from "@/components/system/FaqsInline";
import { WLV2HeroProps } from "@/components/system/WLV2Hero";
import { WLV2ProcessProps } from "@/components/system/WLV2Process";
import { WLV2GLP1BenefitsProps } from "@/components/system/WLV2GLP1Benefits";
import { WLV2ComparisonProps } from "@/components/system/WLV2Comparison";
import { WLV2FAQProps } from "@/components/system/WLV2FAQ";
import { SHV2HeroProps } from "@/components/system/SHV2Hero";
import { SHV2BenefitsProps } from "@/components/system/SHV2Benefits";
import { SHV2ComparisonProps } from "@/components/system/SHV2Comparison";
import { WLV4HeroProps } from "@/components/system/WLV4Hero";
import { WLV4BannerCtaProps } from "@/components/system/WLV4BannerCta";
import { WLV4BMIProps } from "@/components/system/WLV4BMI";
import { ZepBoundProps } from "@/components/system/Zepbound";
import { WLV4MapProps } from "@/components/system/WLV4Map";
import { WLV4HowItWorksProps } from "@/components/system/WLV4HowItWorks";

// Header Types
export interface MarqueeItem {
  Image: Image;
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
}

export interface Image {
  id?: string;
  documentId?: string;
  url: string;
  src?: string;
  alternativeText: string;
  width?: number;
  height?: number;
  ext?: string;
  caption?: string;
}

export type ComponentType =
  | "block.sermoreline"
  | "block.hero-animated-phrases"
  | "block.products"
  | "block.bmi"
  | "block.section-content"
  | "block.recharge-section"
  | "block.personal-solutions"
  | "block.our-solutions"
  | "block.customer-says"
  | "block.medical-team"
  | "block.hero"
  | "block.highlighted-features"
  | "block.results"
  | "block.image-with-features"
  | "block.how-it-works"
  | "block.highlighted-product"
  | "block.ingredients"
  | "block.showcase"
  | "block.faqs"
  | "block.subscribe-form"
  | "block.hero-2"
  | "block.success-stories"
  | "block.transform"
  | "block.how-it-works-2"
  | "block.testimonials"
  | "block.customer-reviews"
  | "block.consultation-process"
  | "block.cta-banner"
  | "block.wlv2-hero"
  | "block.wlv2-process"
  | "block.wlv2-glp1-benefits"
  | "block.wlv2-comparison"
  | "block.wlv2-faq"
  | "block.shv2-hero"
  | "block.shv2-benefits"
  | "block.shv2-comparison"
  | "block.wlv4-hero"
  | "block.wlv-4-map"
  | "block.wlv-4-how-it-works"
  | "block.wlv-4-payment-info"
  | "block.wlv-4-banner-cta"
  | "block.wlv4-bmi"
  | "block.zepbound-section";

interface Base<T extends ComponentType> {
  __component: T;
  id: string;
  createdAt: string;
  updatedAt: string;
}

export interface HeroAnimatedPhrases
  extends Base<"block.hero-animated-phrases">,
  HeroAnimatedPhrasesProps { }
export interface Products extends Base<"block.products">, ProductsProps { }
export interface BMI extends Base<"block.bmi">, MobileBMIProps { }
export interface SectionContent
  extends Base<"block.section-content">,
  SectionContentProps { }
export interface RechargeSection
  extends Base<"block.recharge-section">,
  RechargeMobileProps { }
export interface PersonalSolutions
  extends Base<"block.personal-solutions">,
  PersonalSolutionsProps { }
export interface OurSolutions
  extends Base<"block.our-solutions">,
  OurSolutionsProps { }
export interface CustomerSays
  extends Base<"block.customer-says">,
  CustomerSaysProps { }
export interface MedicalTeam
  extends Base<"block.medical-team">,
  MedicalTeamProps { }
export interface Hero extends Base<"block.hero">, HeroProps { }
export interface HighlightedFeatures
  extends Base<"block.highlighted-features">,
  HighlightedFeaturesProps { }
export interface Results extends Base<"block.results">, ResultsProps { }
export interface ImageWithFeatures
  extends Base<"block.image-with-features">,
  ImageWithFeaturesProps { }
export interface HowItWorks
  extends Base<"block.how-it-works">,
  HowitWorksProps { }
export interface HighlightedProduct
  extends Base<"block.highlighted-product">,
  HighlightedProductProps { }
export interface Ingredients
  extends Base<"block.ingredients">,
  IngredientsProps { }
export interface Showcase
  extends Base<"block.showcase">,
  ShowcaseProps { }
export interface Faqs
  extends Base<"block.faqs">,
  FaqsProps { }
export interface SubscribeForm
  extends Base<"block.subscribe-form">,
  SubscribeFormProps { }
export interface Hero2
  extends Base<"block.hero-2">,
  Hero2Props { }
export interface SuccessStories
  extends Base<"block.success-stories">,
  SuccessStoriesProps { }
export interface Transform
  extends Base<"block.transform">,
  TransformProps { }
export interface HowItWorks2
  extends Base<"block.how-it-works-2">,
  HowItWorks2Props { }
export interface Testimonials
  extends Base<"block.testimonials">,
  TestimonialsProps { }
export interface CustomerReviews
  extends Base<"block.customer-reviews">,
  CustomerReviewsProps { }
export interface ConsultationProcess
  extends Base<"block.consultation-process">,
  ConsultationProcessProps { }
export interface CTABanner
  extends Base<"block.cta-banner">,
  CTABannerProps { }
export interface WLV2Hero
  extends Base<"block.wlv2-hero">,
  WLV2HeroProps { }
export interface WLV2Process
  extends Base<"block.wlv2-process">,
  WLV2ProcessProps { }
export interface WLV2GLP1Benefits
  extends Base<"block.wlv2-glp1-benefits">,
  WLV2GLP1BenefitsProps { }
export interface WLV2Comparison
  extends Base<"block.wlv2-comparison">,
  WLV2ComparisonProps { }
export interface WLV2FAQ
  extends Base<"block.wlv2-faq">,
  WLV2FAQProps { }
export interface SHV2Hero
  extends Base<"block.shv2-hero">,
  SHV2HeroProps { }
export interface SHV2Benefits
  extends Base<"block.shv2-benefits">,
  SHV2BenefitsProps { }
export interface SHV2Comparison
  extends Base<"block.shv2-comparison">,
  SHV2ComparisonProps { }
export interface WLV4Hero
  extends Base<"block.wlv4-hero">,
  WLV4HeroProps { }
export interface WLV4Map
  extends Base<"block.wlv-4-map">,
  WLV4MapProps { }
export interface WLV4HowItWorks
  extends Base<"block.wlv-4-how-it-works">,
  WLV4HowItWorksProps { }
export interface WLV4PaymentInfo
  extends Base<"block.wlv-4-payment-info">,
  WLV4PaymentInfoProps { }
export interface WLV4BannerCta
  extends Base<"block.wlv-4-banner-cta">,
  WLV4BannerCtaProps { }
export interface WLV4BMI
  extends Base<"block.wlv4-bmi">,
  WLV4BMIProps { }
export interface ZepBound
  extends Base<"block.zepbound-section">,
  ZepBoundProps { }

export interface WLV4PaymentInfoProps {
  title?: string;
  plan_title?: string;
  plan_monthly_price?: string;
  plan_total?: string;
  financing_title?: string;
  financing_icons?: Image[];
  comparison_title?: string;
  heros_price?: string;
  heros_description?: string;
  others_price?: string;
  others_description?: string;
  button?: ButtonLink | null;
}

export type Component =
  | HeroAnimatedPhrases
  | Products
  | BMI
  | SectionContent
  | RechargeSection
  | PersonalSolutions
  | OurSolutions
  | CustomerSays
  | MedicalTeam
  | Hero
  | HighlightedFeatures
  | Results
  | ImageWithFeatures
  | HowItWorks
  | HighlightedProduct
  | Ingredients
  | Showcase
  | Faqs
  | SubscribeForm
  | Hero2
  | SuccessStories
  | Transform
  | HowItWorks2
  | Testimonials
  | CustomerReviews
  | ConsultationProcess
  | CTABanner
  | WLV2Hero
  | WLV2Process
  | WLV2GLP1Benefits
  | WLV2Comparison
  | WLV2FAQ
  | SHV2Hero
  | SHV2Benefits
  | SHV2Comparison
  | WLV4Hero
  | WLV4Map
  | WLV4HowItWorks
  | WLV4PaymentInfo
  | WLV4BannerCta
  | WLV4BMI
  | ZepBound;

export interface ProductCategory {
  id: number;
  documentId: string;
  slug: string;
  title: string;
}

export interface ProductFeature {
  id: number;
  text: string;
  icon: Image;
}

export interface ProductStep {
  id: number;
  num: number;
  title: string;
  desc: string;
}

export interface ProductScienceFeature {
  id: number;
  title: string;
  description: string;
  icon: Image;
}

export interface ProductIngredient {
  id: number;
  content: string;
}

export interface PricingFeature {
  id: number;
  text: string;
  icon: Image | null;
}

export interface ProductPricing {
  id: number;
  title: string;
  price: number;
  frecuency: string | null;
  description: string;
  variant: string;
  icon: Image | null;
  features: PricingFeature[];
}

export interface ProductOverviewInformation {
  pretitle: string;
  title: string;
  description: string;
  features: ProductFeature[];
  info_title: string;
  info_content: string;
  consultation_url: string;
  faqs: {
    Question: string;
    Answer: string;
  }[];
  disclaimer: string;
}

export interface ProductCardsCTA {
  title: string;
  cards: {
    image: Image | null;
    description: string;
    button: ButtonLink | null;
    variant: "primary" | "secondary";
  }[];
}

export interface ProductResults {
  pretitle: string;
  title: string;
  description: string;
  image: Image | null;
  results: {
    number: string;
    title: string;
    description: string;
  }[];
}

export interface ProductReviews {
  title: string;
  reviews: {
    stars: number;
    content: string;
    author_name: string;
    role: string;
  }[];
}

export interface CTABannerProps {
  title: string;
  description: string;
  disclaimer: string;
  button: ButtonLink;
  bg_image: Image | null;
}

export interface RelatedProduct {
  title: string;
  description: string;
  buy_url: string;
  slug: string;
  tag: string;
  price: string;
  frequency: string;
  gallery: Image[];
  category: {
    slug: string;
  };
  category_as_treatment: {
    slug: string;
  };
}

export interface Product {
  id: number;
  documentId: string;
  title: string;
  description: string;
  info: string;
  buy_url: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
  slug: string;
  tag: string;
  members: string;
  rating_score: string;
  reviews: string;
  price: number;
  frequency: string;
  original_price: number;
  limited_text: string;
  pay_info: string;
  pay_details: string;
  overview: string;
  how_it_works: string;
  whats_included: string;
  thumbnail: Image;
  gallery: Image[] | null;
  category: ProductCategory;
  category_as_treatment: ProductCategory;
  short_features: ProductFeature[];
  features: ProductFeature[];
  more_features: ProductFeature[];
  benefits: ProductFeature[];
  steps: ProductStep[];
  science_features: ProductScienceFeature[];
  science_features_short: ProductFeature[];
  ingredients: ProductIngredient[];
  pricing: ProductPricing[];
  overview_information?: ProductOverviewInformation;
  product_cards_cta: ProductCardsCTA;
  how_it_works_block: HowitWorksProps;
  results: ProductResults;
  product_reviews: ProductReviews;
  cta_banner: CTABannerProps;
  related_products: RelatedProduct[];
  features_tabs: ImageWithFeaturesProps;
  faqs: FaqsInlineProps;
  for_women: boolean;
}

export interface HighlightedProductsData {
  data: {
    title: string;
    description: string;
    products: Product[];
  };
}

export interface CategoryData {
  data: {
    tag: string;
    title: string;
    description: string;
    consultation_url: string;
    slug: string;
    products: Product[];
    treatments: Product[] | null;
    short_features: Feature[] | null;
    more_features: {
      title: string;
      description: string;
      icon: Image | null;
    }[] | null;
    hero_enabled: boolean;
    page_anchor: ButtonLink | null;
    background_gradient_from: string;
    background_gradient_to: string;
  }
}

export interface SEOMetadata {
  id: number;
  metaTitle: string;
  metaDescription: string;
  keywords: string | null;
  metaRobots: string | null;
  metaViewport: string | null;
  canonicalURL: string | null;
  structuredData: string | null;
}

export interface DynamicData {
  data: {
    seo: null | SEOMetadata;
    blocks: Component[];
  };
}

export interface PageProps {
  blocks: Component[];
}

export interface GlobalProps {
  data: {
    header: HeaderProps;
    footer: FooterProps;
  };
}

// Common Types
export interface ButtonLink {
  href: string;
  text: string;
  target?: string;
  variant?: "primary" | "secondary" | "tertiary" | "quaternary" | "quinary";
}

export interface SocialProof {
  icon?: string;
  text: string;
  type?: "star" | "dot";
}

export interface Feature {
  icon?: Image;
  text: string;
}

export interface Badge {
  text: string;
  color?: string;
  bgColor?: string;
  icon?: Image;
}

// Home Components Types
export interface ProductsProps {
  mainProducts?: Array<{
    title: string;
    subtitle?: string;
    media: Image;
    button?: ButtonLink;
  }>;
  productCards?: Array<{
    image: Image;
    title: string;
    hover?: string;
    hover_from?: string;
    hover_to?: string;
    href: string;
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
