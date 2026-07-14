import Link from "next/link";
import { BrandOrb } from "@/components/brand/BrandOrb";

export default function NotFound() {
  return <section className="not-found"><div className="container"><BrandOrb size="lg" decorative /><p className="eyebrow">404</p><h1>That page or role is not in this prototype.</h1><p>Unknown vacancy slugs return a real 404. Use the current dated vacancy snapshot instead.</p><div className="button-row"><Link className="button button--candidate" href="/vacancies">View vacancies</Link><Link className="button button--ghost" href="/">Return home</Link></div></div></section>;
}
