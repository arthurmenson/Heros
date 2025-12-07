import { HeaderProps, FooterProps, FooterFormData } from "@/types";

export const BASE_URL =
  process.env.NODE_ENV === "production" ? 
    'https://heros-core.onrender.com' :
   'http://localhost:1337';
export const Token = process.env.STRAPI_API_TOKEN;

export interface CmsMainProps {
  global: {
    header: HeaderProps;
    footer: FooterProps;
    footer_datum: FooterFormData;
  };
}
