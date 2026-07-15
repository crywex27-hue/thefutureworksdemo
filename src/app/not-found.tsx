import Link from "next/link";
import { BrandOrb } from "@/components/brand/BrandOrb";

export default function NotFound() {
  return <section className="not-found"><div className="container"><BrandOrb size="lg" decorative /><p className="eyebrow">404</p><h1>We could not find that page.</h1><p>Browse current vacancies or return to the homepage.</p><div className="button-row"><Link className="button button--candidate" href="/vacancies">View vacancies</Link><Link className="button button--ghost" href="/">Return home</Link></div></div></section>;
}
