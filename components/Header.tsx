import { SiteConfig } from "@/lib/blazeblog";
import Link from "next/link";
import Image from "next/image";

const Header = ({ config }: { config: SiteConfig }) => {
  const { siteConfig, headerNavigationLinks } = config;

  return (
    <header className="bg-base-100 border-b">
      <div className="container mx-auto navbar">
        <div className="navbar-start">
          <div className="dropdown">
            <label tabIndex={0} className="btn btn-ghost lg:hidden">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" /></svg>
            </label>
            <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
              {headerNavigationLinks?.map((link) => (
                <li key={link.url}><Link href={link.url}>{link.label}</Link></li>
              ))}
            </ul>
          </div>
          <Link href="/" className="btn btn-ghost normal-case text-xl">
            {siteConfig.logoPath ? (
              <Image src={siteConfig.logoPath} alt={siteConfig.seoTitle} width={120} height={32} className="h-8 w-auto" />
            ) : (
              siteConfig.seoTitle
            )}
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            {headerNavigationLinks?.map((link) => (
              <li key={link.url}><Link href={link.url}>{link.label}</Link></li>
            ))}
          </ul>
        </div>
        <div className="navbar-end">
          {/* Future: Add search or other actions here */}
        </div>
      </div>
    </header>
  );
};

export default Header;
