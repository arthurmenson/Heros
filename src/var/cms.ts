import { HeaderProps, FooterProps, FooterFormData, Component } from "@/types";

export const BASE_URL =
  process.env.NODE_ENV === "production" ? 
    'https://heros-core.onrender.com' :
   'http://localhost:1337';
export const Token = process.env.STRAPI_API_TOKEN;

export interface CmsMainProps {
  blocks: Component[];
  global: {
    header: HeaderProps;
    footer: FooterProps;
    footer_datum: FooterFormData;
  };
}
