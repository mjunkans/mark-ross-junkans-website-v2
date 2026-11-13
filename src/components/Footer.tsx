import Link from "next/link";

const navLinks = [
  { href: "/books", label: "Books" },
  { href: "/blog", label: "Essays" },
  { href: "/speaking", label: "Speaking" },
  { href: "/podcast", label: "Podcast" },
  { href: "/about", label: "About" },
  { href: "/store", label: "Store" },
  { href: "/contact", label: "Contact" },
];

const socialLinks = [
  {
    href: "https://www.amazon.com/stores/Mark-Ross-Junkans/author/B0GCXX63WC",
    label: "Amazon",
  },
  {
    href: "https://substack.com/@markrossjunkans",
    label: "Substack",
  },
  {
    href: "https://www.linkedin.com/in/markjunkans",
    label: "LinkedIn",
  },
  { href: "https://x.com/mjunkans", label: "X" },
  {
    href: "https://www.facebook.com/profile.php?id=61579646231991",
    label: "Facebook",
  },
];

const linkClass = "py-2 text-sand/75 transition-colors hover:text-brass";

export default function Footer() {
  return (
    <footer className="bg-navy text-sand border-t border-sand/15">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 md:py-14">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <Link
            href="/"
            className="font-newsreader text-2xl font-medium text-sand transition-colors hover:text-brass"
          >
            Mark Ross Junkans
          </Link>

          <div className="flex flex-col gap-4 md:items-end">
            <nav aria-label="Footer">
              <ul className="flex flex-wrap gap-x-7 gap-y-1 text-[15px]">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={`inline-block ${linkClass}`}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <ul className="flex flex-wrap gap-x-7 gap-y-1 text-[15px]">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-block ${linkClass}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-sand/15 pt-6 text-sm text-sand/60 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 Mark Ross Junkans. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="transition-colors hover:text-brass">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-brass">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
