import { Link } from "@/components/Link";
export default function NotFound() {
  return <section className="wrap section lost"><h1>We can’t find that page.</h1><p>It may have moved. The home page is a good place to start again.</p><Link className="btn btn-o" href="/">Go home</Link></section>;
}
