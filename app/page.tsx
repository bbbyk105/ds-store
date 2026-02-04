"use client";

import Image from "next/image";

const CDN = "https://hybrid-hub.uk/cdn/shop";
const CDN_FILES = `${CDN}/files`;
const CDN_VIDEOS =
  "https://hybrid-hub.uk/cdn/shop/videos/c/vp/9d3b89ad1be74015a6ec7cfde8d37831";

const NAV_LINKS = ["SHOP", "BEHIND THE BRAND", "GIFT CARD", "CONTACT"];

const HERO_VIDEO_SRC = `${CDN_VIDEOS}/9d3b89ad1be74015a6ec7cfde8d37831.HD-1080p-7.2Mbps-59317933.mp4?v=0`;
const HERO_POSTER = `${CDN_FILES}/preview_images/9d3b89ad1be74015a6ec7cfde8d37831.thumbnail.0000000000.jpg?v=1760092717&width=1920`;
const LOGO_SRC = `${CDN_FILES}/HH_ICON-01.png?height=62&v=1756403661`;

const NEW_IN_PRODUCTS = [
  {
    name: "SKULL CAP",
    price: "£44.95",
    image: `${CDN_FILES}/Screenshot2026-01-30at11.17.23.png?v=1769771890&width=800`,
  },
  {
    name: "TECHNICAL GLOVES",
    price: "£34.95",
    image: `${CDN_FILES}/Screenshot2026-01-30at11.06.56.png?v=1769771589&width=800`,
  },
  {
    name: "SNOOD",
    price: "£29.95",
    image: `${CDN_FILES}/Screenshot_2026-01-30_at_11.24.12.png?v=1769774876&width=800`,
  },
  {
    name: "365 TRAINING TEE 'ALWAYS EARNED. NEVER GIVEN.'",
    price: "£49.95",
    image: `${CDN_FILES}/Screenshot2026-01-30at11.27.02.png?v=1769774865&width=800`,
  },
];

const UNSPLASH = {
  tees: "https://images.unsplash.com/photo-1521572163478-63514e64860d?w=600&q=80",
  hoodies:
    "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&q=80",
  jackets:
    "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80",
  tanks:
    "https://images.unsplash.com/photo-1571945153237-4929e783af6a?w=600&q=80",
  accessories:
    "https://images.unsplash.com/photo-1588850561407-64bc75742f48?w=600&q=80",
  joggers:
    "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",
  shorts:
    "https://images.unsplash.com/photo-1591195853828-11ab59a1ad70?w=600&q=80",
  bundles:
    "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80",
};

const CATEGORIES = [
  { name: "TEES", count: "8 PRODUCTS", image: UNSPLASH.tees },
  { name: "HOODIES", count: "7 PRODUCTS", image: UNSPLASH.hoodies },
  { name: "JACKETS", count: "5 PRODUCTS", image: UNSPLASH.jackets },
  { name: "TANKS", count: "4 PRODUCTS", image: UNSPLASH.tanks },
  { name: "ACCESSORIES", count: "9 PRODUCTS", image: UNSPLASH.accessories },
  { name: "JOGGERS", count: "6 PRODUCTS", image: UNSPLASH.joggers },
  { name: "SHORTS", count: "5 PRODUCTS", image: UNSPLASH.shorts },
  { name: "BUNDLES", count: "3 PRODUCTS", image: UNSPLASH.bundles },
];

const FOOTER_COLUMNS = [
  {
    title: "ACCOUNT INFORMATION",
    links: [
      "CREATE AN ACCOUNT",
      "LOGIN",
      "MANAGE MEMBERSHIPS",
      "ORDERS",
      "REFUNDS & RETURNS",
    ],
  },
  {
    title: "DELIVERY & RETURNS",
    links: ["SHIPPING POLICY", "REFUND POLICY", "FAQ'S"],
  },
  {
    title: "HELP & SUPPORT",
    links: [
      "CONTACT US",
      "TERMS & CONDITIONS",
      "PRIVACY POLICY",
      "TERMS OF SERVICE",
    ],
  },
  {
    title: "STAY UP TO DATE",
    links: ["NEWSLETTER", "AFFILIATES", "CAREERS"],
  },
];

const PAYMENT_METHODS = [
  "Visa",
  "Mastercard",
  "American Express",
  "PayPal",
  "Apple Pay",
  "Google Pay",
  "Shop Pay",
  "Link",
];

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white color-scheme-5">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="/" className="shrink-0">
            <Image
              src={LOGO_SRC}
              alt="THE HYBRID HUB"
              width={62}
              height={62}
              className="h-[62px] w-auto"
              unoptimized
            />
          </a>
          <nav className="absolute left-1/2 flex -translate-x-1/2 gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href="#"
                className="text-xs font-medium uppercase tracking-wider text-white hover:opacity-80"
              >
                {link}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-5">
            <button
              type="button"
              aria-label="Search"
              className="text-white hover:opacity-80"
            >
              <SearchIcon />
            </button>
            <button
              type="button"
              aria-label="Cart"
              className="flex items-center gap-1.5 text-white hover:opacity-80"
            >
              <CartIcon />
              <span className="text-xs font-medium">0</span>
            </button>
            <button
              type="button"
              aria-label="Account"
              className="text-white hover:opacity-80"
            >
              <UserIcon />
            </button>
            <button
              type="button"
              className="flex items-center gap-1 text-xs font-medium uppercase tracking-wider text-white hover:opacity-80"
            >
              JPY ¥
              <ChevronDownIcon />
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero: video + 365 / THE HYBRID HUB (HTML 通り) */}
        <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-black md:min-h-[85vh]">
          <div className="absolute inset-0">
            <div className="absolute inset-0 flex items-center justify-center">
              <video
                playsInline
                autoPlay
                loop
                muted
                preload="metadata"
                className="h-full w-full object-cover"
                poster={HERO_POSTER}
              >
                <source src={HERO_VIDEO_SRC} type="video/mp4" />
              </video>
            </div>
            <div
              className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent"
              aria-hidden
            />
          </div>
          <div className="relative z-1 text-center">
            <p
              className="font-accent text-6xl font-bold tracking-tight text-white md:text-8xl"
              style={{
                fontFamily:
                  "var(--font-bricolage), Bricolage Grotesque, sans-serif",
              }}
            >
              365
            </p>
            <p className="mt-1 text-sm font-medium uppercase tracking-[0.3em] text-white/90 md:text-base">
              THE HYBRID HUB
            </p>
          </div>
        </section>

        {/* NEW IN (HTML の product list 相当) */}
        <section className="border-b border-white/10 px-6 py-12">
          <h2 className="mb-8 text-3xl font-bold uppercase tracking-tight md:text-4xl">
            New In
          </h2>
          <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
            {NEW_IN_PRODUCTS.map((product) => (
              <a
                key={product.name}
                href="#"
                className="group min-w-[220px] shrink-0 md:min-w-[260px]"
              >
                <div className="aspect-square overflow-hidden rounded-sm bg-[#2a2a2a]">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={800}
                    height={800}
                    className="h-full w-full object-cover transition group-hover:scale-105"
                    sizes="(max-width: 768px) 220px, 260px"
                    unoptimized
                  />
                </div>
                <p className="mt-3 text-sm font-medium uppercase tracking-wide text-white">
                  {product.name}
                </p>
                <p className="mt-1 text-sm text-white/80">{product.price}</p>
              </a>
            ))}
          </div>
        </section>

        {/* カテゴリグリッド */}
        <section className="grid grid-cols-2 gap-4 border-b border-white/10 p-6 md:grid-cols-4">
          {CATEGORIES.map((cat) => (
            <a key={cat.name} href="#" className="group flex flex-col">
              <div className="aspect-square overflow-hidden rounded-sm bg-[#2a2a2a]">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  width={400}
                  height={400}
                  className="h-full w-full object-cover transition group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
              <p className="mt-3 text-sm font-medium uppercase tracking-wide text-white">
                {cat.name}
              </p>
              <p className="mt-0.5 text-xs text-white/70">{cat.count}</p>
            </a>
          ))}
        </section>

        {/* BEHIND THE BRAND & TRAINING PROGRAMS */}
        <section className="grid grid-cols-1 md:grid-cols-2">
          <a
            href="#"
            className="group relative flex min-h-[320px] items-end justify-between bg-[#1a1a1a] p-8 md:min-h-[400px]"
          >
            <div className="absolute inset-0">
              <Image
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80"
                alt=""
                fill
                className="object-cover opacity-60 transition group-hover:opacity-70"
                sizes="50vw"
              />
              <div className="absolute inset-0 bg-black/40" />
            </div>
            <h2 className="relative text-3xl font-bold uppercase tracking-tight text-white md:text-4xl">
              Behind the Brand
            </h2>
            <span className="relative text-white">
              <ArrowRightIcon />
            </span>
          </a>
          <a
            href="#"
            className="group relative flex min-h-[320px] items-end justify-between bg-[#1a1a1a] p-8 md:min-h-[400px]"
          >
            <div className="absolute inset-0">
              <Image
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&q=80"
                alt=""
                fill
                className="object-cover opacity-60 transition group-hover:opacity-70"
                sizes="50vw"
              />
              <div className="absolute inset-0 bg-black/40" />
            </div>
            <h2 className="relative text-3xl font-bold uppercase tracking-tight text-white md:text-4xl">
              Training Programs
            </h2>
            <span className="relative text-white">
              <ArrowRightIcon />
            </span>
          </a>
        </section>

        {/* Subscribe */}
        <section className="bg-white px-6 py-16 text-center text-black">
          <h2 className="text-3xl font-bold uppercase tracking-tight md:text-4xl">
            Subscribe
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-black/80">
            BE THE FIRST TO KNOW ABOUT NEW COLLECTIONS, EARLY BIRD OFFERS, &
            MORE. NO SPAM, WE PROMISE!
          </p>
          <form
            className="mx-auto mt-8 flex max-w-md items-stretch overflow-hidden rounded border border-black/20"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="EMAIL ADDRESS"
              className="flex-1 bg-white px-4 py-3 text-sm uppercase tracking-wider text-black placeholder:text-black/50 focus:outline-none"
            />
            <button
              type="submit"
              className="bg-black p-3 text-white hover:bg-black/90"
              aria-label="Subscribe"
            >
              <ArrowRightIcon className="text-white" />
            </button>
          </form>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10 bg-black px-6 py-12 text-white">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col items-center gap-6 pb-10 md:flex-row md:justify-center md:gap-12">
              <Image
                src={LOGO_SRC}
                alt="THE HYBRID HUB"
                width={62}
                height={62}
                className="h-10 w-auto opacity-90"
                unoptimized
              />
              <div className="flex gap-8">
                <a
                  href="#"
                  aria-label="Instagram"
                  className="text-white hover:opacity-80"
                >
                  <InstagramIcon />
                </a>
                <a
                  href="#"
                  aria-label="TikTok"
                  className="text-white hover:opacity-80"
                >
                  <TikTokIcon />
                </a>
                <a
                  href="#"
                  aria-label="YouTube"
                  className="text-white hover:opacity-80"
                >
                  <YouTubeIcon />
                </a>
              </div>
            </div>
            <nav className="grid grid-cols-2 gap-8 md:grid-cols-4">
              {FOOTER_COLUMNS.map((col) => (
                <div key={col.title}>
                  <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-white/90">
                    {col.title}
                  </p>
                  <ul className="space-y-2">
                    {col.links.map((link) => (
                      <li key={link}>
                        <a
                          href="#"
                          className="text-xs text-white/70 hover:text-white"
                        >
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
              {PAYMENT_METHODS.map((name) => (
                <span
                  key={name}
                  className="text-xs font-medium uppercase text-white/60"
                >
                  {name}
                </span>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 text-xs text-white/50">
              <span>© 2025, THE HYBRID HUB.</span>
              <span>POWERED BY SHOPIFY</span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

function SearchIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M20 21a8 8 0 1 0-16 0" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function ArrowRightIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}
