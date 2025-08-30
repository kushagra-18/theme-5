import { SiteConfig } from "@/lib/blazeblog";
import Link from "next/link";
import NewsletterForm from "./NewsletterForm";

const Footer = ({ config }: { config: SiteConfig }) => {
  const { siteConfig, footerNavigationLinks, featureFlags } = config;

  return (
    <footer className="footer p-10 bg-base-200 text-base-content">
      <nav>
        <h6 className="footer-title">Links</h6>
        {footerNavigationLinks?.map((link) => (
          <Link key={link.url} href={link.url} className="link link-hover">{link.label}</Link>
        ))}
      </nav>
      {featureFlags.enableNewsletters && <NewsletterForm />}
      <aside className="w-full col-span-full md:col-span-2 lg:col-span-3 mt-4 md:mt-0 md:place-self-end md:justify-self-end">
        <p className="text-center md:text-right">Copyright © {new Date().getFullYear()} - All right reserved by {siteConfig.seoTitle}</p>
      </aside>
    </footer>
  );
};

export default Footer;
