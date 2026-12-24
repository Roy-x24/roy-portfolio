import { LANGS } from "../../data/portfolio";
import { renderOgImage } from "../../data/ogImage";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));

export async function GET(_request, { params }) {
  return renderOgImage((await params).lang, { width: 1200, height: 630 });
}
