import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import { Toaster } from "sonner";
import ConditionalFooter from "@/components/ConditionalFooter";
import MotionProvider from "@/components/MotionProvider";
import RepLinkCapture from "@/components/RepLinkCapture";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.providenceauto.co.uk"),
  title: {
    default:
      "World’s Largest Borderless Showroom | Global Car Sourcing & Direct Import",
    template: "%s | Providence Auto",
  },
  description:
    "Import your dream car anywhere in the world. Our own teams in seven countries export it to your port, with clearance support. Get a quote.",
  keywords: [
    "Global car sourcing",
    "direct car import service",
    "tax-efficient vehicle procurement",
    "borderless car showroom",
    "international car exporter",
    "car sourcing teams worldwide",
    "import cars from overseas",
    "7-seater family SUVs",
    "luxury executive sedans",
    "premium electric vehicles",
    "high-performance supercars",
    "right-hand drive imports",
  ],
  authors: [{ name: "Providence Auto" }],
  creator: "Providence Auto",
  // No `icons` block on purpose. src/app/favicon.ico already exists, and Next's
  // file convention emits the <link rel="icon"> for it with a content hash
  // (/favicon.ico?favicon.<hash>.ico). Declaring "/favicon.ico" here as well
  // published a SECOND, unhashed URL for the same bytes — Search Console duly
  // crawled both and filed both under "Crawled - currently not indexed".
  //
  // Deleting the block leaves exactly one icon URL, and the hashed one is the
  // better survivor: it can be cached forever and still change when the icon
  // does. (`apple` pointed at the .ico too, which was wrong regardless — an
  // apple-touch-icon has to be a 180x180 PNG. If one is ever wanted, add
  // src/app/apple-icon.png and the convention will pick it up.)
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.providenceauto.co.uk/",
    siteName: "Providence Auto",
    title: "World’s Largest Borderless Showroom | Global Car Sourcing",
    description:
      "Seven countries, our own people in every one. Save on luxury SUVs, sedans and performance cars by importing direct. Shipped to your port, with clearance support.",
    // 1200x630 is the card size every scraper crops to. This used to be
    // /logo.png at 1007x967 — a near-square logo, which Slack, LinkedIn, X and
    // iMessage all letterbox or centre-crop into something that reads as a
    // broken image. CLAUDE.md makes 1200x630 a standing requirement for every
    // page; the site-wide default was the one place still failing it.
    //
    // A single car, cut from the first homepage hero (public/home/hero-1920.webp,
    // plate already blurred). It replaced /og/default.jpg on 2026-11-03: that
    // photo — a car inside a transporter — had been saved sideways, so every
    // preview showed it rotated (business instruction: one clear car, upright).
    // It has a new filename because WhatsApp and Facebook cache a preview by
    // image URL; overwriting default.jpg would have kept the sideways card.
    images: [
      {
        url: "/og/default-audi-r8.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "A grey Audi R8 on an open road at sunset",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Providence Auto | Global Car Sourcing & Direct Import",
    description:
      "Import your dream car anywhere in the world, exported by our own teams in seven countries.",
    // `summary_large_image` crops to 1200x630; the square logo was being
    // letterboxed. Same card as Open Graph above.
    images: ["/og/default-audi-r8.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Structured Data for SEO/AEO
  //
  // The office list is duplicated from src/config/countries.ts on purpose: this
  // is the ROOT layout, so every page pays for whatever it imports, and the
  // country config pulls in lucide icon references it does not need here. Keep
  // the two in sync when an office is added or its country changes.
  //
  // `slug` is null for an office with no page under /import-cars-from, so a
  // presence-only country never emits a URL that redirects. There are none
  // today: since 2026-09-23 the presence list is the same seven we buy in.
  const offices: { name: string; region: string; slug: string | null }[] = [
    { name: "United Kingdom", region: "Europe", slug: "united-kingdom" },
    { name: "Japan", region: "East Asia", slug: "japan" },
    { name: "United Arab Emirates", region: "Middle East", slug: "uae" },
    { name: "India", region: "South Asia", slug: "india" },
    { name: "Thailand", region: "South-East Asia", slug: "thailand" },
    { name: "Australia", region: "Oceania", slug: "australia" },
    { name: "New Zealand", region: "Oceania", slug: "new-zealand" },
  ];

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "AutoDealer",
    name: "Providence Auto",
    url: "https://www.providenceauto.co.uk/",
    logo: "https://www.providenceauto.co.uk/logo.png",
    description:
      "International vehicle sourcing and export group with physical offices in the UK, Japan, the UAE, India, Thailand, Australia and New Zealand.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "468 Church Lane, Kingsbury",
      addressLocality: "London",
      postalCode: "NW9 8UA",
      addressCountry: "UK",
    },
    telephone: "+44 208 004 3000",
    areaServed: "Worldwide",
    subOrganization: offices.map((office) => ({
      "@type": "LocalBusiness",
      name: `Providence Auto ${office.name}`,
      ...(office.slug
        ? {
            url: `https://www.providenceauto.co.uk/import-cars-from/${office.slug}`,
          }
        : {}),
      areaServed: office.region,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Global Car Sourcing",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Car import for private buyers",
            description:
              "Import a car direct from source, inspected before your money moves and shipped CNF to your port, at the price a dealer pays at source.",
            url: "https://www.providenceauto.co.uk/b2c",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Car sourcing for dealers",
            description:
              "Import stock direct from source for your dealership, inspected before your money moves and shipped CNF to your port.",
            url: "https://www.providenceauto.co.uk/b2b",
          },
        },
      ],
    },
  };

  // The classes we export, each linked to its own page (seo-page-rules.md
  // T-43: the list used to name five categories with no URL at all).
  const categorySchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: [
      ["Import Cars", "/import/cars"],
      ["Import Luxury Cars", "/import/luxury-cars"],
      ["Import SUVs", "/import/suvs"],
      ["Import Electric Cars", "/import/electric-cars"],
      ["Import Hybrid Cars", "/import/hybrid-cars"],
      ["Import 7-Seater Cars", "/import/7-seater-cars"],
      ["Import Bikes", "/import-bikes"],
    ].map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      url: `https://www.providenceauto.co.uk${path}`,
    })),
  };

  return (
    <html lang="en">
      <head>
        <meta
          name="facebook-domain-verification"
          content="x4qs1qthrb8eitu7o99x54n7m6y2hm"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(categorySchema) }}
        />
        {/* If JS is unavailable, show scroll-reveal content instead of leaving it hidden */}
        <noscript>
          <style>{`.pa-reveal,.pa-reveal-immediate{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        {/* Reveal runtime — decoupled from React so reveals fire as the HTML
                parses (not after hydration). Motion via the Web Animations API so
                it never conflicts with hover/transition styles and the revealed
                state stays declaratively visible.

                SCOPE: this runtime drives `.pa-reveal` only — the below-the-fold
                variant. `.pa-reveal-immediate` is animated entirely in CSS (see
                globals.css) and is deliberately not touched here, because
                anything above the fold must be able to paint without waiting for
                a script. Handing the first screen to this runtime is what
                produced a 20.2s mobile LCP.

                A `.pa-reveal` element ships at opacity:0, so anything that stops
                this runtime from running leaves real content invisible on a
                fully loaded page. IntersectionObserver alone is not enough of a
                guarantee: its callbacks ride the rendering lifecycle, so a phone
                whose main thread is busy hydrating can hold a section on screen
                and unrevealed for seconds. So the observer is backed by a
                synchronous sweep — a plain getBoundingClientRect test that needs
                no frame — run at parse time, on scroll, on resize and on load. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){
  var RM = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var EASE = 'cubic-bezier(0.16,1,0.3,1)';
  var pending = [];
  var io = null;
  function reveal(el){
    if(el.__par || el.classList.contains('pa-revealed')) return;
    el.__par = 1;
    el.classList.add('pa-revealed');
    if(io){ try{ io.unobserve(el); }catch(e){} }
    if(RM || typeof el.animate !== 'function') return;
    var y=el.getAttribute('data-ry')||0, x=el.getAttribute('data-rx')||0, s=el.getAttribute('data-rs')||1;
    var d=parseInt(el.getAttribute('data-rd')||'600',10), delay=parseInt(el.getAttribute('data-rdelay')||'0',10);
    try{
      el.animate(
        [
          {opacity:0, transform:'translate3d('+x+'px,'+y+'px,0) scale('+s+')'},
          {opacity:1, transform:'translate3d(0,0,0) scale(1)'}
        ],
        {duration:d, delay:delay, easing:EASE, fill:'backwards'}
      );
    }catch(e){}
  }
  io = ('IntersectionObserver' in window) ? new IntersectionObserver(function(es){
    for(var i=0;i<es.length;i++){ if(es[i].isIntersecting) reveal(es[i].target); }
  }, {rootMargin:'0px 0px 15% 0px', threshold:0}) : null;
  function near(el){
    var r = el.getBoundingClientRect();
    var h = window.innerHeight || document.documentElement.clientHeight || 0;
    if(r.top === 0 && r.bottom === 0 && r.left === 0) return false;
    return r.top < h * 1.15 && r.bottom > 0;
  }
  function sweep(){
    if(!pending.length) return;
    var rest = [], i, el;
    for(i=0;i<pending.length;i++){
      el = pending[i];
      if(el.classList.contains('pa-revealed')) continue;
      if(near(el)) reveal(el); else rest.push(el);
    }
    pending = rest;
  }
  var queued = false;
  function onScroll(){
    if(queued) return;
    queued = true;
    setTimeout(function(){ queued = false; sweep(); }, 120);
  }
  function add(el){
    if(!io){ reveal(el); return; }
    io.observe(el);
    pending.push(el);
  }
  // Ambient CSS loops (rule book §5.6): anything marked data-pa-loop pauses
  // while it is off screen. Absent an observer it simply keeps running.
  var lio = ('IntersectionObserver' in window) ? new IntersectionObserver(function(es){
    for(var i=0;i<es.length;i++){
      if(es[i].isIntersecting) es[i].target.removeAttribute('data-pa-offscreen');
      else es[i].target.setAttribute('data-pa-offscreen','');
    }
  }, {rootMargin:'100px 0px'}) : null;
  function loop(el){ if(lio && !el.__pal){ el.__pal = 1; lio.observe(el); } }
  function scan(root){
    var els=(root||document).querySelectorAll('.pa-reveal:not(.pa-revealed)');
    for(var i=0;i<els.length;i++) add(els[i]);
    var ls=(root||document).querySelectorAll('[data-pa-loop]');
    for(i=0;i<ls.length;i++) loop(ls[i]);
    sweep();
  }
  if(window.MutationObserver){
    new MutationObserver(function(muts){
      for(var i=0;i<muts.length;i++){
        var nodes=muts[i].addedNodes;
        for(var j=0;j<nodes.length;j++){
          var n=nodes[j];
          if(n.nodeType===1){
            if(n.classList && n.classList.contains('pa-reveal')) add(n);
            if(n.hasAttribute && n.hasAttribute('data-pa-loop')) loop(n);
            if(n.querySelectorAll) scan(n);
          }
        }
      }
    }).observe(document.documentElement,{childList:true,subtree:true});
  }
  addEventListener('scroll', onScroll, {passive:true});
  addEventListener('resize', onScroll);
  addEventListener('load', sweep);
  function init(){ scan(); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();`,
          }}
        />
      </head>
      <Script
        id="gtm-script"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-K7GCCZXQ');`,
        }}
      />
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen`}
      >
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-K7GCCZXQ"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <MotionProvider>
          <div className="flex-1">{children}</div>
          <ConditionalFooter />
        </MotionProvider>
        <Toaster position="bottom-right" richColors />
        <RepLinkCapture />
      </body>
    </html>
  );
}
