import { BASE_URL, Token } from "@/var/cms";
import Home_Main from "./home";

async function getData() {
  const headers = {
    Authorization: `Bearer ${Token}`,
  };

  const [homeRes, globalRes] = await Promise.all([
    fetch(`${BASE_URL}/api/home?populate=*`, {
      method: "GET",
      headers,
      cache: "no-store",
    }),
    fetch(`${BASE_URL}/api/global?
populate[Header][populate]=*&
populate[Header][populate][Marquee][populate]=*&
populate[Header][populate][Marquee][populate][Image][populate]=*&
populate[Header][populate][Links][populate]=*&
populate[Footer][populate]=*&
populate[Footer][populate][Medias][populate]=*&
populate[Footer][populate][Medias][populate][Icon][populate]=*&
populate[Faqs][populate]=*`, {
      method: "GET",
      headers,
      cache: "no-store",
    }),
  ]);

  const home = await homeRes.json();
  const global = await globalRes.json();

  return { home, global };
}

export default async function Home() {
  const { home: data, global } = await getData();
  
  return <Home_Main data={data} global={global} />
}
