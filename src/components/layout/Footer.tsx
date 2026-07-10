import Link from "next/link";
import { Container } from "./Container";
import { Link2, MessageCircle, Mail } from "lucide-react";

const FOOTER_LINKS = [
  {
    heading: "Explore",
    links: [
      { href: "/ecosystem", label: "Ecosystem" },
      { href: "/knowledge", label: "Knowledge" },
      { href: "/community", label: "Community" },
      { href: "/about", label: "About VIIN" },
    ],
  },
  {
    heading: "Get Involved",
    links: [
      { href: "/join", label: "Join VIIN" },
      { href: "/about#members", label: "Members" },
      { href: "/about#partners", label: "Partners" },
      { href: "/community#summit", label: "Impact Summit" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-mist">
      <Container className="py-16">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight text-ink">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink text-sm font-bold text-white">
                V
              </span>
              <span className="text-[15px]">VIIN</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">
              Vietnam Impact Investing Network is the digital home of Vietnam&apos;s
              impact investing ecosystem — connecting investors, enterprises,
              foundations, universities, ecosystem builders and government.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="VIIN on LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:border-ink/30 hover:text-ink"
              >
                <Link2 className="h-4 w-4" />
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="VIIN on Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:border-ink/30 hover:text-ink"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href="mailto:hello@viin.example.org"
                aria-label="Email VIIN"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:border-ink/30 hover:text-ink"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {FOOTER_LINKS.map((group) => (
            <div key={group.heading}>
              <p className="text-sm font-semibold text-ink">{group.heading}</p>
              <ul className="mt-4 space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink-soft transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 text-xs text-ink-soft sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} Vietnam Impact Investing Network. All rights reserved.</p>
          <p>Building the digital home of Vietnam&apos;s impact investing ecosystem.</p>
        </div>
      </Container>
    </footer>
  );
}
