import { HeaderProps, FooterProps, FooterFormData, Component } from "@/types";

export const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
export const Token = process.env.STRAPI_API_TOKEN;

export interface CmsMainProps {
  blocks: Component[];
  global: {
    header: HeaderProps;
    footer: FooterProps;
    footer_datum: FooterFormData;
  };
}
