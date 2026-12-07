import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/SectionHeader";

const stack = ["Next.js", "Stripe", "Cloudflare R2", "Resend", "sharp", "shadcn/ui"];

const ideas = [
  {
    title: "Sell photos as downloads",
    text: "Buyers choose a photo and a quality, pay by card and receive a download link by email, much like Gumroad.",
  },
  {
    title: "Run by the photographer",
    text: "The photographer sets texts, photos, prices, colors, fonts, sections and legal details from the admin area.",
  },
  {
    title: "One install per photographer",
    text: "The code is the same for everyone. Each photographer has their own install, with their own hosting, storage and Stripe account.",
  },
];

const visitorFeatures = [
  {
    title: "Shop and photo pages",
    text: "Visitors can filter the shop by collection. For each quality, the photo page gives the real pixel size and the largest print it allows at 300 dpi, drawn next to an A4 sheet for scale.",
  },
  {
    title: "Cart",
    text: "A cart holds up to 20 photos, paid in one go and delivered in one email. It is stored in the browser, but the server always takes prices from the catalog.",
  },
  {
    title: "Gallery and articles",
    text: "The exhibition gallery is sorted by category and shown as a carousel, a grid or a masonry layout. There is also a blog, and pages the photographer can add to the menu.",
  },
  {
    title: "Private client galleries",
    text: "Each photo shoot can get a password-protected gallery. Clients download full-resolution files through signed links, and search engines don't index it.",
  },
  {
    title: "French and English",
    text: "The whole public site is available in French and English. When the photographer saves content in the admin, DeepL translates it.",
  },
  {
    title: "Photo protection",
    text: "Visitors only see 1200 px previews, watermarked if the photographer wants. The files for sale are never public.",
  },
];

const adminFeatures = [
  {
    title: "Uploads",
    text: "The photographer drags and drops photos (up to 300 MB each), which go straight from the browser to storage. The site then builds every quality from the original.",
  },
  {
    title: "Prices and qualities",
    text: "The photographer defines up to ten qualities, each with a name, a use and a size, then prices each photo. A quality that would deliver the same file as a cheaper one isn't offered.",
  },
  {
    title: "Sales",
    text: "The sales list comes from Stripe and exports to CSV for accounting. From there the photographer can resend a buyer's email or create promo codes, and gets an email for every sale.",
  },
  {
    title: "Appearance",
    text: "The photographer picks fonts, light and dark colors, corner style, section order and shop layout. The admin refuses colors with too little contrast.",
  },
  {
    title: "Legal pages",
    text: "The legal notice, terms of sale and privacy policy fill themselves in from the details entered in the admin. Anything missing shows up in red.",
  },
  {
    title: "Backups and security",
    text: "Every save keeps a copy, and the last 30 versions can be restored. Login attempts are rate-limited, but devices the photographer has already used stay allowed.",
  },
];

const purchaseSteps = [
  {
    title: "Choose",
    text: "The buyer picks a quality and clicks Buy, or fills a cart.",
  },
  {
    title: "Pay",
    text: "They pay on Stripe Checkout by card, Apple Pay or Google Pay, with a promo code if they have one.",
  },
  {
    title: "Receive",
    text: "Stripe notifies the site, which emails the buyer and the photographer. If an email fails, Stripe tries again later.",
  },
  {
    title: "Download",
    text: "The link lasts 30 days. Each download re-checks the payment, then redirects to a 5-minute signed storage link.",
  },
];

const technicalChoices = [
  "There is no database. Data is stored as JSON files in a private Cloudflare R2 bucket, alongside the photos.",
  "Stripe and DeepL keys are entered in the admin and encrypted in storage. Saving a Stripe key creates its webhook automatically.",
  "Business rules (prices, qualities, settings, account, sales) sit in dependency-free modules with their own tests.",
  "Visit stats come from Cloudflare Web Analytics, which sets no cookies, so the site needs no consent banner.",
  "The site runs on Railway, with the domain at Cloudflare.",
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
          work and buy photos as high-resolution downloads. The photographer
          manages everything from an admin area and never has to open the code.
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
            Want to sell your photos online without giving a cut to a platform
            or writing any code? I can set up the same site for you, with your
            work, your shop and private galleries for your clients, all managed
            from your own admin area.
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
