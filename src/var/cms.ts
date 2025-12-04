
export const BASE_URL =
  process.env.NODE_ENV === "production" ? 
    'https://heros-core.onrender.com' :
   'http://localhost:1337';
export const Token = '264cd77780fbacc5ba5c56627cf4cd2750297931e4176ea4f8a82986cb91fe277fc670f0fe78843702b4298aacfe7c4afb18265dcfef9ab5e4c0ac7aea92cd01ce63f5ebd687afd95db1575998693a5a8ef1b4f88e99dd6d95087144f70fee64add4979d35a771bce316e5cd1c5d6dc31e301f3a649c1cc24c409a93d3fa7249'

export interface CmsMainProps {
  data: unknown;
  global: unknown;
}
