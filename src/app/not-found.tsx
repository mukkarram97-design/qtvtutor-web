import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
export default function NotFound() {
  return (<><PageHero arabic="٤٠٤" title="This Page Has Moved or Doesn’t Exist." lede="Try the courses page, or book a free trial." /><section data-nav-theme="light" className="bg-sage py-16"><div className="container-x flex gap-3"><Link href="/courses" className="btn btn-emerald">Browse Courses</Link><Link href="/" className="btn border border-night/20">Go Home</Link></div></section></>);
}
