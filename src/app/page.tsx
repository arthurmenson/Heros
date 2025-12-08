import { BASE_URL, Token } from "@/var/cms";
import Home_Main from "./home";
import { DynamicData } from "@/types";

async function getData() {
  const headers = {
    Authorization: `Bearer ${Token}`,
  };

  const [homeRes, globalRes] = await Promise.all([
    fetch(`${BASE_URL}/api/home`, {
      method: "GET",
      headers,
      cache: "no-store",
    }),
    fetch(`${BASE_URL}/api/global`, {
      method: "GET",
      headers,
      cache: "no-store",
    }),
  ]);

  const { data }: DynamicData = await homeRes.json();
  const global = await globalRes.json();

  return { home: data, global: global.data };
}

export default async function Home() {
  const { home: data, global } = await getData();

  return <Home_Main blocks={data.blocks} global={global} />
}
