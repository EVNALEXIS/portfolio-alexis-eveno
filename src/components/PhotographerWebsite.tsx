import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/SectionHeader";

const stack = ["Next.js", "Stripe", "Cloudflare R2", "Resend", "sharp", "shadcn/ui"];

const ideas = [
  {
    title: "Sell photos as downloads",
    text: "Buyers pick a photo and a quality, pay by card and get a download link by email, the way Gumroad works.",
  },
  {
    title: "No code for the photographer",
    text: "Texts, photos, prices, colors, fonts, sections and legal details are all set from an admin area.",
  },
  {
    title: "One codebase, many photographers",
    text: "Each photographer gets their own install: their hosting, their storage, their Stripe account.",
  },
];

const visitorFeatures = [
  {
    title: "Shop and photo pages",
    text: "Filter by collection. Each quality shows its real pixel size and the largest print it allows at 300 dpi, next to an A4 sheet for scale.",
  },
  {
    title: "Cart",
    text: "Up to 20 photos in one payment and one email. The cart lives in the browser, and prices are always re-read from the catalog on the server.",
  },
  {
    title: "Gallery and articles",
    text: "An exhibition gallery (carousel, grid or masonry, by category), a blog with rich articles and free pages added to the menu.",
  },
  {
    title: "Private client galleries",
    text: "Password-protected gallery for a photo shoot, full-resolution downloads through signed links, not indexed.",
  },
  {
    title: "French and English",
    text: "The whole public site exists in both languages. Content typed in the admin is translated with DeepL when it is saved.",
  },
  {
    title: "Photo protection",
    text: "The site only shows 1200 px previews, with an optional watermark. Files that are sold are never public.",
  },
];

const adminFeatures = [
  {
    title: "Uploads",
    text: "Drag and drop up to 300 MB per photo, sent straight from the browser to storage. Every quality is generated from the original.",
  },
  {
    title: "Prices and qualities",
    text: "Up to ten qualities with a name, a use and a size. Prices are set photo by photo, and a quality that would deliver the same file as a cheaper one is hidden.",
  },
  {
    title: "Sales",
    text: "Sales read from Stripe, CSV export for accounting, resend the email, promo codes. The photographer gets an email for every sale.",
  },
  {
    title: "Appearance",
    text: "Fonts, colors for light and dark mode (low-contrast colors are refused), corner style, section order and shop layout.",
  },
  {
    title: "Legal pages",
    text: "Legal notice, terms of sale and privacy policy are filled from the admin details. Missing fields show in red.",
  },
  {
    title: "Backups and security",
    text: "The last 30 versions of every settings file can be restored. Login is rate-limited, and the photographer's own devices stay allowed.",
  },
];

const purchaseSteps = [
  {
    title: "Choose",
    text: "The buyer picks a quality and clicks Buy, or fills a cart.",
  },
  {
    title: "Pay",
    text: "Stripe Checkout: card, Apple Pay, Google Pay and promo codes.",
  },
  {
    title: "Receive",
    text: "A Stripe webhook triggers one email to the buyer and one to the photographer. If sending fails, Stripe retries.",
  },
  {
    title: "Download",
    text: "The link lasts 30 days. Each download re-checks the payment, then redirects to a 5-minute signed storage link.",
  },
];

const technicalChoices = [
  "No database: data is stored as JSON files in a private Cloudflare R2 bucket, next to the photos.",
  "Stripe and DeepL keys are entered in the admin and encrypted in storage. Saving a Stripe key creates its webhook automatically.",
  "Business rules (prices, qualities, settings, account, sales) live in dependency-free modules covered by tests.",
  "Visit stats from Cloudflare Web Analytics: no cookies, so no consent banner.",
  "Hosted on Railway, domain on Cloudflare.",
];

function FeatureGrid({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
      {items.map(({ title, text }) => (
        <li
          key={title}
          className="flex flex-col gap-4 rounded-2xl bg-card p-6 ring-1 ring-foreground/10"
        >
          <h3 className="text-xl font-semibold">{title}</h3>
          <p className="leading-relaxed text-muted-foreground">{text}</p>
        </li>
      ))}
    </ul>
  );
}

// Screen recording, started by the visitor (no autoplay: saves data, respects reduced motion)
function Demo({ name, label }: { name: string; label: string }) {
  const base = `/projects/photographer-website/${name}`;
  return (
    <video
      src={`${base}.mp4`}
      poster={`${base}.jpg`}
      aria-label={label}
      controls
      muted
      loop
      playsInline
      preload="none"
      className="aspect-[8/5] w-full rounded-2xl bg-card ring-1 ring-foreground/10"
    />
  );
}

const sectionClass = "mx-auto flex max-w-5xl flex-col gap-12 border-t px-6 py-8";

export function PhotographerWebsite() {
  return (
    <>
      <section
        id="hero"
        aria-labelledby="page-title"
        className="mx-auto flex max-w-5xl flex-col gap-6 px-6 pt-16 pb-8"
      >
        <a
          href="/#projects"
          className="flex w-fit items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden="true" /> All projects
        </a>
        <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
          Side project
        </p>
        <h1
          id="page-title"
          className="text-4xl font-bold tracking-tight sm:text-6xl"
        >
          Photographer website
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
          A portfolio and online shop for photographers. Visitors browse the
          work and buy photos as high-resolution downloads; the photographer
          runs everything from an admin area, without touching code.
        </p>
        <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
          {stack.map((tech) => (
            <li key={tech}>
              <Badge variant="outline">{tech}</Badge>
            </li>
          ))}
        </ul>
        <Button asChild className="h-12 w-fit rounded-full px-6">
          <a href="https://lesevasionsdeve.fr" target="_blank" rel="noreferrer">
            <ExternalLink /> See an example
          </a>
        </Button>
        <div className="flex flex-col gap-4 rounded-2xl bg-card p-6 ring-1 ring-foreground/10 sm:p-8">
          <h2 className="text-2xl font-semibold">You're a photographer?</h2>
          <p className="max-w-2xl leading-relaxed text-muted-foreground">
            Sell your photos online with no platform commission and without
            writing a line of code: a site that looks like you, with your
            portfolio, your shop and your client galleries, all managed from
            your own admin area.
          </p>
          <Button asChild variant="outline" className="h-12 w-fit rounded-full px-6">
            <a href="/#contact">
              Let's talk about your site <ArrowRight />
            </a>
          </Button>
        </div>
      </section>

      <section id="idea" aria-labelledby="idea-title" className={sectionClass}>
        <SectionHeader id="idea-title" label="What it is" title="The idea" />
        <FeatureGrid items={ideas} />
      </section>

      <section id="visitors" aria-labelledby="visitors-title" className={sectionClass}>
        <SectionHeader id="visitors-title" label="Public site" title="For visitors" />
        <Demo name="presentation" label="Screen recording of the public site: shop, gallery and photo pages" />
        <FeatureGrid items={visitorFeatures} />
      </section>

      <section id="admin" aria-labelledby="admin-title" className={sectionClass}>
        <SectionHeader id="admin-title" label="Admin area" title="For the photographer" />
        <Demo name="admin" label="Screen recording of the admin area: adding a photo and managing the shop" />
        <FeatureGrid items={adminFeatures} />
      </section>

      <section id="purchase" aria-labelledby="purchase-title" className={sectionClass}>
        <SectionHeader id="purchase-title" label="How it works" title="A purchase, step by step" />
        <ol className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
          {purchaseSteps.map(({ title, text }, i) => (
            <li
              key={title}
              className="flex flex-col gap-4 rounded-2xl bg-card p-6 ring-1 ring-foreground/10"
            >
              <span
                className="font-heading text-3xl font-semibold text-highlight"
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="technical" aria-labelledby="technical-title" className={sectionClass}>
        <SectionHeader id="technical-title" label="Under the hood" title="Technical choices" />
        <ul className="flex flex-col gap-4">
          {technicalChoices.map((choice) => (
            <li
              key={choice}
              className="border-l-2 border-highlight pl-4 leading-relaxed text-muted-foreground"
            >
              {choice}
            </li>
          ))}
        </ul>
      </section>

    </>
  );
}
