import type React from "react";
import type { Component } from "@/types";
import HeroAnimatedPhrases from "@/components/system/HeroAnimatedPhrases";
import Products from "@/components/system/Products";
import BMI from "@/components/system/MobileBMI";
import SectionContent from "@/components/system/SectionContent";
import Hero from "@/components/system/Hero";
import RechargeMobile from "@/components/system/RechargeMobile";
import PersonalSolutions from "@/components/system/PersonalSolutions";
import OurSolutions from "@/components/system/OurSolutions";
import CustomerSays from "@/components/system/CustomerSays";
import MedicalTeam from "@/components/system/MedicalTeam";
import HighlightedFeatures from "@/components/system/HighlightedFeatures";
import Results from "@/components/system/Results";
import ImageWithFeatures from "@/components/system/ImageWithFeatures";
import HowitWorks from "@/components/system/HowItWorks";
import HighlightedProduct from "@/components/system/HighlightedProduct";
import Ingredients from "@/components/system/Ingredients";
import Showcase from "@/components/system/Showcase";
import Faqs from "@/components/system/Faqs";
import SubscribeForm from "@/components/system/SubscribeForm";
import Hero2 from "@/components/system/Hero2";
import SuccessStories from "@/components/system/SuccessStories";
import Transform from "@/components/system/Transform";
import HowItWorks2 from "@/components/system/HowItWorks2";
import Testimonials from "@/components/system/Testimonials";
import CustomerReviews from "@/components/system/CustomerReviews";
import ConsultationProcess from "@/components/system/ConsultationProcess";
import { CTABanner } from "@/components/system/CTABanner";
import WLV2Hero from "@/components/system/WLV2Hero";
import WLV2Process from "@/components/system/WLV2Process";
import WLV2GLP1Benefits from "@/components/system/WLV2GLP1Benefits";
import WLV2Comparison from "@/components/system/WLV2Comparison";
import WLV2FAQ from "@/components/system/WLV2FAQ";
import SHV2Hero from "@/components/system/SHV2Hero";
import SHV2Benefits from "@/components/system/SHV2Benefits";
import SHV2Comparison from "@/components/system/SHV2Comparison";
import WLV4Hero from "@/components/system/WLV4Hero";
import WLV4PaymentInfo from "@/components/system/WLV4PaymentInfo";
import WLV4BannerCta from "@/components/system/WLV4BannerCta";
import WLV4Map from "@/components/system/WLV4Map";
import WLV4HowItWorks from "@/components/system/WLV4HowItWorks";
import Zepbound from "@/components/system/Zepbound";
import WLV4BMI from "@/components/system/WLV4BMI";

function renderComponent(component: Component, i: number) {
  let RenderComponent: React.ElementType;

  switch (component.__component) {
    case "block.hero-animated-phrases":
      RenderComponent = HeroAnimatedPhrases;
      break;
    case "block.products":
      RenderComponent = Products;
      break;
    case "block.bmi":
      RenderComponent = BMI;
      break;
    case "block.section-content":
      RenderComponent = SectionContent;
      break;
    case "block.recharge-section":
      RenderComponent = RechargeMobile;
      break;
    case "block.personal-solutions":
      RenderComponent = PersonalSolutions;
      break;
    case "block.our-solutions":
      RenderComponent = OurSolutions;
      break;
    case "block.customer-says":
      RenderComponent = CustomerSays;
      break;
    case "block.medical-team":
      RenderComponent = MedicalTeam;
      break;
    case "block.hero":
      RenderComponent = Hero;
      break;
    case "block.highlighted-features":
      RenderComponent = HighlightedFeatures;
      break;
    case "block.results":
      RenderComponent = Results;
      break;
    case "block.image-with-features":
      RenderComponent = ImageWithFeatures;
      break;
    case "block.how-it-works":
      RenderComponent = HowitWorks;
      break;
    case "block.highlighted-product":
      RenderComponent = HighlightedProduct;
      break;
    case "block.ingredients":
      RenderComponent = Ingredients;
      break;
    case "block.showcase":
      RenderComponent = Showcase;
      break;
    case "block.faqs":
      RenderComponent = Faqs;
      break;
    case "block.subscribe-form":
      RenderComponent = SubscribeForm;
      break;
    case "block.hero-2":
      RenderComponent = Hero2;
      break;
    case "block.success-stories":
      RenderComponent = SuccessStories;
      break;
    case "block.transform":
      RenderComponent = Transform;
      break;
    case "block.how-it-works-2":
      RenderComponent = HowItWorks2;
      break;
    case "block.testimonials":
      RenderComponent = Testimonials;
      break;
    case "block.customer-reviews":
      RenderComponent = CustomerReviews;
      break;
    case "block.consultation-process":
      RenderComponent = ConsultationProcess;
      break;
    case "block.cta-banner":
      RenderComponent = CTABanner;
      break;
    case "block.wlv2-hero":
      RenderComponent = WLV2Hero;
      break;
    case "block.wlv-4-payment-info":
      RenderComponent = WLV4PaymentInfo;
      break;
    case "block.wlv-4-map":
      RenderComponent = WLV4Map;
      break;
    case "block.wlv2-process":
      RenderComponent = WLV2Process;
      break;
    case "block.wlv2-glp1-benefits":
      RenderComponent = WLV2GLP1Benefits;
      break;
    case "block.wlv2-comparison":
      RenderComponent = WLV2Comparison;
      break;
    case "block.wlv2-faq":
      RenderComponent = WLV2FAQ;
      break;
    case "block.shv2-hero":
      RenderComponent = SHV2Hero;
      break;
    case "block.shv2-benefits":
      RenderComponent = SHV2Benefits;
      break;
    case "block.shv2-comparison":
      RenderComponent = SHV2Comparison;
      break;
    case "block.wlv4-hero":
      RenderComponent = WLV4Hero;
      break;
    case "block.wlv-4-how-it-works":
      RenderComponent = WLV4HowItWorks;
      break;
    case "block.wlv-4-banner-cta":
      RenderComponent = WLV4BannerCta;
      break;
    case "block.zepbound-section":
      RenderComponent = Zepbound;
      break;
    case "block.wlv4-bmi":
      RenderComponent = WLV4BMI;
      break;
    default:
      return null;
  }

  // Extract metadata fields and spread the rest as props
  const { __component, createdAt, updatedAt, ...props } = component;

  return <RenderComponent key={i} {...props} />;
}

function renderComponents(components: Component[]): React.ReactNode[] {
  const renderedBlocks: React.ReactNode[] = [];

  for (let i = 0; i < components.length; i++) {
    renderedBlocks.push(renderComponent(components[i], i));
  }

  return renderedBlocks;
}

export default renderComponents;
