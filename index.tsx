import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import heroImg from "@/assets/hero-cargo-lashing.webp";
import slingImg from "@/assets/polyester-webbing-sling.webp";
import ratchetImg from "@/assets/ratchet-lashing-belt.webp";
import { QuoteSection } from "@/components/quote-section";
import { Button } from "@/components/ui/button";
import { organizationJsonLd } from "@/lib/site";

const title = "Ratchet Lashing Belt & Polyester Webbing Sling Supplier in Mumbai | Shreenath Enterprises";
const description =
  "Shreenath Enterprises, Mumbai supplies ratchet lashing belts for cargo securing and polyester webbing slings for lifting. Request a quote for your size and quantity.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(organizationJsonLd) }],
  }),
  component: Index,
});

const products = [
  {
    to: "/ratchet-lashing-belt",
    name: "Ratchet Lashing Belt",
    img: ratchetImg,
    alt: "Orange polyester ratchet lashing belt with steel ratchet and double J hooks",
    text: "Polyester webbing with a ratchet tensioner for tying down and securing cargo on trucks, trailers and containers.",
  },
  {
    to: "/polyester-webbing-sling",
    name: "Polyester Webbing Sling",
    img: slingImg,
    alt: "Violet, green and yellow flat polyester webbing slings with reinforced eyes",
    text: "Flat, colour-coded lifting slings with reinforced eyes that lift loads without damaging finished surfaces.",
  },
] as const;

function Index() {
  return (
    <>
      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              Shreenath Enterprises · Mumbai, Maharashtra
            </p>
            <h1 className="mt-4 text-5xl font-bold sm:text-6xl lg:text-7xl">
              Ratchet Lashing Belts &amp; Polyester Webbing Slings
            </h1>
            <p className="mt-5 max-w-xl text-lg text-ink-muted">
              Cargo securing and lifting products for transporters, warehouses, fabricators and
              project sites. Send us your size and quantity for a quote.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="font-semibold">
                <a href="#quote">
                  Get a Quote <ArrowRight />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-ink-border bg-transparent text-ink-foreground hover:bg-ink-border hover:text-ink-foreground"
              >
                <a href="#products">View products</a>
              </Button>
            </div>
          </div>
          <img
            src={heroImg}
            alt="Orange ratchet lashing belts securing wooden crates on a flatbed truck"
            width={1200}
            height={900}
            fetchPriority="high"
            className="aspect-4/3 w-full rounded-md object-cover"
          />
        </div>
        <div className="webbing-stripe h-2" aria-hidden="true" />
      </section>

      <section id="products" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">Our main products</p>
        <h2 className="mt-3 text-4xl font-bold sm:text-5xl">Built for securing and lifting</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {products.map((p) => (
            <article key={p.to} className="overflow-hidden rounded-md border border-border bg-card">
              <img
                src={p.img}
                alt={p.alt}
                width={1200}
                height={900}
                loading="lazy"
                className="aspect-4/3 w-full object-cover"
              />
              <div className="p-6">
                <h3 className="text-3xl font-bold">{p.name}</h3>
                <p className="mt-3 text-muted-foreground">{p.text}</p>
                <Link
                  to={p.to}
                  className="mt-5 inline-flex items-center gap-2 font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4 hover:text-primary"
                >
                  {p.name} details <ArrowRight className="size-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2">
          <div>
            <h2 className="text-4xl font-bold">Which one do you need?</h2>
            <p className="mt-4 text-muted-foreground">
              Both are made from polyester webbing, but they do different jobs and must not be
              swapped for each other.
            </p>
          </div>
          <dl className="space-y-6">
            <div className="border-l-4 border-primary pl-5">
              <dt className="font-display text-2xl font-bold uppercase">To hold a load in place</dt>
              <dd className="mt-1 text-muted-foreground">
                Use a{" "}
                <Link to="/ratchet-lashing-belt" className="font-semibold text-foreground underline">
                  ratchet lashing belt
                </Link>
                . The ratchet pulls the webbing tight so cargo cannot shift during transport.
              </dd>
            </div>
            <div className="border-l-4 border-primary pl-5">
              <dt className="font-display text-2xl font-bold uppercase">To lift a load</dt>
              <dd className="mt-1 text-muted-foreground">
                Use a{" "}
                <Link to="/polyester-webbing-sling" className="font-semibold text-foreground underline">
                  polyester webbing sling
                </Link>
                . It is rated by working load limit for use with cranes, hoists and forklifts.
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <QuoteSection title="Get a price for your requirement" />
    </>
  );
}
