import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, Phone, Clock } from "lucide-react";
import { OpenStatus } from "@/components/ui/OpenStatus";
import { HoursList } from "@/components/ui/HoursList";
import {
  categories,
  productsIn,
  signatureProducts,
  SMOKED_MEAT_INCLUDES,
  SMOKED_MEAT_SIDES,
  getProduct,
  type VisualKey,
} from "@/data/menu";
import { site } from "@/data/site";
import { formatDA } from "@/lib/format";
import { galleryPhotos } from "@/lib/images";
import { cn } from "@/lib/cn";
import { ProductCard } from "@/components/menu/ProductCard";
import { DishArt } from "@/components/illustrations/DishArt";
import { ButtonLink, buttonClass } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, SectionHeading } from "@/components/ui/SectionHeading";

const container = "mx-auto w-full max-w-[88rem] px-4 sm:px-6 lg:px-10";

/* ——— Signatures ——— */
export function Signatures() {
  return (
    <section id="signatures" aria-labelledby="signatures-title" className="py-24 sm:py-32">
      <div className={container}>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Les signatures"
            title={<span id="signatures-title">Trois raisons d&apos;allumer le feu</span>}
          />
          <Reveal>
            <Link href="/menu" className="group inline-flex min-h-11 items-center gap-2 font-display text-lg font-bold uppercase tracking-[0.16em] text-cream hover:text-ivory">
              Toute la carte
              <ArrowRight className="size-5 transition-transform duration-500 group-hover:translate-x-1" aria-hidden />
            </Link>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {signatureProducts.map((product, i) => (
            <Reveal key={product.id} delay={i * 120} className={cn(i === 0 && "md:col-span-2 xl:col-span-1")}>
              <div className="relative h-full">
                <span aria-hidden className="pointer-events-none absolute -top-7 left-4 z-10 font-display text-6xl font-black text-ivory/10">
                  0{i + 1}
                </span>
                <ProductCard product={product} className="h-full" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ——— Le fumoir : viandes fumées & packs ——— */
export function Smokehouse() {
  const cuts = productsIn("viandes-fumees").filter((p) => p.packs);
  const bouzelouf = getProduct("bouzelouf");
  const packs = cuts[0]?.packs ?? [];

  return (
    <section aria-labelledby="fumoir-title" className="relative overflow-hidden border-y border-ivory/10 bg-coal-900 py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute -top-40 right-[-10%] h-[40rem] w-[40rem] rounded-full bg-ember/15 blur-[120px]" />
      <div className={cn(container, "relative")}>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              eyebrow="Le fumoir"
              title={
                <span id="fumoir-title">
                  L&apos;agneau <span className="font-serif font-normal normal-case italic text-ember-bright">fumé</span>
                </span>
              }
              intro={<p>Trois pièces d&apos;agneau, quatre packs, et toute la générosité de la table Meat Love.</p>}
            />
            <Reveal delay={120} className="mt-10">
              <blockquote className="border-l-2 border-ember pl-6 font-serif text-2xl leading-snug text-cream italic sm:text-[1.7rem]">
                {SMOKED_MEAT_INCLUDES}
              </blockquote>
            </Reveal>

            <Reveal delay={200} className="mt-10">
              <p className="pb-3 font-display text-sm font-bold uppercase tracking-[0.24em] text-ash" id="packs-caption">
                Packs — Épaule, Tchang &amp; Collier d&apos;agneau
              </p>
              <div className="overflow-hidden rounded-2xl border border-ivory/10">
                <table aria-labelledby="packs-caption" className="w-full table-fixed text-left">
                  <thead className="bg-ivory/[0.04]">
                    <tr>
                      {packs.map((pack) => (
                        <th key={pack.id} scope="col" className="px-3 py-3 font-display text-sm font-bold uppercase tracking-[0.14em] text-cream sm:px-5">
                          {pack.label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      {packs.map((pack) => (
                        <td key={pack.id} className="border-t border-ivory/10 px-3 py-4 font-display text-lg font-bold tabular-nums text-glow sm:px-5 sm:text-2xl">
                          {formatDA(pack.price)}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </Reveal>
          </div>

          <div className="space-y-6">
            {cuts.map((product, i) => (
              <Reveal key={product.id} delay={i * 100}>
                <ProductCard product={product} variant="feature" />
              </Reveal>
            ))}
            {bouzelouf ? (
              <Reveal>
                <ProductCard product={bouzelouf} variant="row" className="p-4" />
              </Reveal>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ——— Offert avec chaque viande ——— */
export function Complimentary() {
  return (
    <section aria-labelledby="offert-title" className="relative py-24 sm:py-32">
      <div className={container}>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <SectionHeading
            eyebrow="Offert avec chaque viande"
            title={<span id="offert-title">La table est déjà dressée</span>}
            intro={
              <p>
                Avec chaque plat de viande fumée, toutes les entrées chaudes et froides offertes et toutes les sauces
                Meat Love.
              </p>
            }
          />
          <Reveal delay={120}>
            <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[1.75rem] border border-ivory/10 bg-ivory/10 sm:grid-cols-3">
              {SMOKED_MEAT_SIDES.map((side, i) => (
                <li key={side} className="group flex aspect-[4/3] flex-col justify-between bg-coal-950 p-5 transition-colors hover:bg-coal-900 sm:p-6">
                  <span className="font-sans text-xs tabular-nums text-ember-bright">0{i + 1}</span>
                  <span className="font-serif text-3xl capitalize italic sm:text-4xl">{side}</span>
                </li>
              ))}
              <li className="col-span-2 flex items-center justify-between gap-4 bg-ember px-6 py-6 text-coal-950 sm:col-span-3">
                <span className="font-display text-2xl font-black uppercase sm:text-3xl">+ Toutes les sauces Meat Love</span>
                <span className="font-display text-sm font-bold uppercase tracking-[0.24em]">Offert</span>
              </li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ——— Aperçu de la carte ——— */
export function MenuPreview() {
  return (
    <section aria-labelledby="carte-title" className="border-t border-ivory/10 bg-coal-900/50 py-24 sm:py-32">
      <div className={container}>
        <SectionHeading eyebrow="La carte" title={<span id="carte-title">Sept chapitres, un seul feu</span>} />
        <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, i) => {
            const items = productsIn(category.id);
            const paid = items.filter((p) => p.price > 0).map((p) => p.price);
            const lead = items[0];
            return (
              <Reveal as="li" key={category.id} delay={(i % 4) * 90} className={cn(category.id === "viandes-fumees" && "sm:col-span-2 lg:row-span-2")}>
                <Link
                  href={`/menu#${category.id}`}
                  className={cn(
                    "group relative flex h-full min-h-56 flex-col justify-between overflow-hidden rounded-[1.5rem] border border-ivory/10 bg-coal-950 p-6 transition-[border-color] duration-500 hover:border-ember/50",
                    category.id === "viandes-fumees" && "min-h-80 lg:min-h-full",
                  )}
                >
                  <div
                    aria-hidden
                    className={cn(
                      "absolute top-8 right-4 text-ivory/25 transition-[color,transform] duration-700 ease-out-expo group-hover:-translate-y-1.5 group-hover:text-cream/60",
                      category.id === "viandes-fumees" ? "size-56 sm:size-64 lg:top-12 lg:right-8 lg:size-72" : "size-28 sm:size-32",
                    )}
                  >
                    {lead ? <DishArt visual={lead.visual} className="dish-art size-full" /> : null}
                  </div>
                  <div className="relative flex items-center justify-between">
                    <span className="font-sans text-xs tabular-nums text-ember-bright">0{i + 1}</span>
                    <ArrowUpRight className="size-5 text-ash transition-[color,transform] duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ivory" aria-hidden />
                  </div>
                  <div className="relative">
                    <h3 className={cn("font-display leading-[0.92] font-extrabold uppercase", category.id === "viandes-fumees" ? "text-5xl sm:text-6xl" : "text-3xl")}>
                      {category.name}
                    </h3>
                    <p className="mt-2 text-sm text-ash">
                      {items.length} produit{items.length > 1 ? "s" : ""}
                      {paid.length ? ` · dès ${formatDA(Math.min(...paid))}` : ""}
                    </p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ——— Ambiance / galerie ——— */
type GalleryTile = { kind: "photo"; src: string } | { kind: "art"; visual: VisualKey; text: string };

// Mosaïque : les photos fournies d'abord, complétées par les visuels de la maison.
const artTiles: GalleryTile[] = [
  { kind: "art", visual: "brisket-burger", text: "Smoked Brisket Burger" },
  { kind: "art", visual: "lamb-neck", text: "Braise allumée à midi" },
  { kind: "art", visual: "smoked-chicken", text: "Poulet fumé" },
  { kind: "art", visual: "soup", text: "Produits frais du jour" },
];
const tileSpans = ["col-span-2 row-span-2", "", "", "md:col-span-2"];

// Légendes des photos de galerie, par nom de fichier (sans extension).
const galleryCaptions: Record<string, string> = {
  "01-viande-mijotee": "Le feu, la viande, l'amour",
  "02-hmiss": "Hmiss offert",
  "03-short-ribs": "Short ribs",
  "04-metbal": "Metbal offert",
};
const captionFor = (src: string) => galleryCaptions[src.split("/").pop()!.replace(/\.[^.]+$/, "")] ?? "Meat Love";

export function Gallery() {
  const photos: GalleryTile[] = galleryPhotos.slice(0, 4).map((src) => ({ kind: "photo", src }));
  const tiles = [...photos, ...artTiles].slice(0, Math.max(4, photos.length));

  return (
    <section aria-labelledby="galerie-title" className="py-24 sm:py-32">
      <div className={container}>
        <SectionHeading eyebrow="Ambiance" title={<span id="galerie-title">Fumée, braise &amp; partage</span>} />
        <div className="mt-14 grid auto-rows-[12rem] grid-cols-2 gap-4 md:auto-rows-[16rem] md:grid-cols-4">
          {tiles.map((tile, i) => (
            <Reveal
              key={tile.kind === "photo" ? tile.src : tile.text}
              delay={i * 90}
              className={cn(
                "group relative flex items-end overflow-hidden rounded-[1.25rem] border border-ivory/10 bg-coal-900 p-5",
                tileSpans[i % tileSpans.length],
              )}
            >
              {tile.kind === "photo" ? (
                <>
                  <Image
                    src={tile.src}
                    alt={`Meat Love — ${captionFor(tile.src)}`}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1400ms] ease-out-expo group-hover:scale-105"
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-coal-950/80 via-coal-950/10 to-transparent" />
                  <p className={cn("relative font-serif leading-none italic", i === 0 ? "text-4xl sm:text-5xl" : "text-2xl sm:text-3xl")}>
                    {captionFor(tile.src)}
                  </p>
                </>
              ) : (
                <>
                  <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,color-mix(in_oklab,var(--color-ember)_40%,transparent),transparent_65%)]" />
                  <DishArt visual={tile.visual} className="dish-art absolute inset-0 m-auto h-[80%] w-[80%] text-cream/70 transition-transform duration-[1400ms] ease-out-expo group-hover:scale-105" />
                  <p className={cn("relative font-serif leading-none italic", i === 0 ? "text-4xl sm:text-5xl" : "text-2xl sm:text-3xl")}>{tile.text}</p>
                </>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ——— Histoire (extrait) ——— */
export function StoryTeaser() {
  return (
    <section aria-labelledby="histoire-title" className="relative overflow-hidden border-y border-ivory/10 bg-coal-900 py-28 sm:py-40">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-[radial-gradient(ellipse_at_50%_100%,color-mix(in_oklab,var(--color-ember)_22%,transparent),transparent_70%)]" />
      <div className={cn(container, "relative text-center")}>
        <Reveal>
          <Eyebrow className="justify-center">Notre histoire</Eyebrow>
        </Reveal>
        <Reveal delay={100}>
          <h2 id="histoire-title" className="mx-auto mt-8 max-w-5xl font-serif text-[clamp(2.4rem,6vw,5.2rem)] leading-[1.02] text-balance">
            Produits frais du jour, pain brioché maison et <span className="text-ember-bright italic">braise allumée à midi.</span>
          </h2>
        </Reveal>
        <Reveal delay={200} className="mt-12">
          <ButtonLink href="/notre-histoire" variant="outline">
            Découvrir notre histoire
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}

/* ——— Accès & contact ——— */
export function VisitUs() {
  return (
    <section id="horaires" aria-labelledby="visite-title" className="scroll-mt-24 py-24 sm:py-32">
      <div className={cn(container, "grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20")}>
        <div>
          <SectionHeading
            eyebrow="Horaires & accès"
            title={<span id="visite-title">La braise vous attend</span>}
            intro={
              <p>
                Sur place, à emporter ou en livraison : appelez-nous, on s&apos;occupe du reste.
              </p>
            }
          />
          <Reveal delay={100} className="mt-10 flex flex-col gap-3 sm:flex-row">
            {site.phone ? (
              <a href={`tel:${site.phone.tel}`} className={buttonClass("primary")}>
                <Phone className="size-5" aria-hidden />
                {site.phone.display}
              </a>
            ) : null}
            {site.map ? (
              <a href={site.map.link} target="_blank" rel="noopener noreferrer" className={buttonClass("outline")}>
                <MapPin className="size-5" aria-hidden />
                Nous trouver
              </a>
            ) : null}
          </Reveal>
          <Reveal delay={160} className="mt-8 flex flex-wrap gap-2">
            {site.services.map((service) => (
              <span key={service} className="rounded-full border border-ivory/15 px-4 py-2 text-sm text-cream">
                {service}
              </span>
            ))}
          </Reveal>
        </div>

        <Reveal delay={120} className="rounded-[1.75rem] border border-ivory/10 bg-coal-900 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ivory/10 pb-5">
            <h3 className="flex items-center gap-2.5 font-display text-xl font-bold uppercase tracking-[0.16em]">
              <Clock className="size-5 text-ember-bright" aria-hidden /> Horaires
            </h3>
            <OpenStatus />
          </div>
          <HoursList className="mt-2" />
          <p className="mt-4 text-sm text-ash">
            {site.hoursNote} — dernière commande à {site.lastOrder}.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
