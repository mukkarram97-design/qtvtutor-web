import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
export default function NotFound() {
  return (<><PageHero arabic="٤٠٤" title="This page has moved or doesn’t exist." lede="Try the courses page, or book a free trial." /><section className="bg-sage py-16"><div className="container-x flex gap-3"><Link href="/courses" className="btn btn-emerald">Browse courses</Link><Link href="/" className="btn border border-night/20">Go home</Link></div></section></>);
}
