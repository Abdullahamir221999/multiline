import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Package } from "lucide-react";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { ACCESSORIES } from "@/lib/accessories";
import { createWhatsAppLink } from "@/lib/contact";

export const metadata: Metadata = {
  title: "EV Charging Accessories | Multiline",
  description:
    "Charger stands, adapters and installation accessories, supplied and fitted by Multiline.",
};

/* =========================================================
    /products/accessories

    Short dark hero so the transparent header reads, then a
    plain grid. Every item is enquire-only on WhatsApp.
========================================================= */

export default function AccessoriesPage() {
  return (
    <main className="bg-canvas">
      {/* HERO */}

      <section className="bg-ink pb-16 pt-[118px] lg:pb-20">
        <div className="page-pad page-shell">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-[13px] text-white/60"
          >
            <Link
              href="/ev-chargers"
              className="transition-colors hover:text-white"
            >
              EV Charging
            </Link>
            <ChevronRight
              aria-hidden="true"
              className="h-[14px] w-[14px]"
              strokeWidth={1.8}
            />
            <span className="text-white/85">Accessories</span>
          </nav>

          <h1 className="mt-8 text-[42px] font-semibold leading-[1.02] tracking-[-0.035em] text-white sm:text-[52px] lg:text-[62px]">
            Accessories
          </h1>

          <p className="mt-5 max-w-[560px] text-[16px] leading-[1.65] text-white/75 sm:text-[17px]">
            Stands, adapters and the parts that finish an
            installation — supplied and fitted by Multiline.
          </p>
        </div>
      </section>

      {/* GRID */}

      <section className="py-16 lg:py-24">
        <div className="page-pad page-shell">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ACCESSORIES.map((item) => (
              <article
                key={item.id}
                className="flex h-full flex-col rounded-[24px] bg-white p-6"
              >
                <div className="relative flex h-[200px] w-full items-center justify-center overflow-hidden rounded-[18px] bg-white">
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-contain p-4"
                    />
                  ) : (
                    <Package
                      aria-hidden="true"
                      strokeWidth={1.2}
                      className="h-[56px] w-[56px] text-ink-faint"
                    />
                  )}
                </div>

                {item.group && (
                  <p className="mt-6 text-[12px] font-semibold uppercase tracking-[0.1em] text-ink-faint">
                    {item.group}
                  </p>
                )}

                <h2 className="mt-2 text-[21px] font-semibold leading-[1.2] tracking-[-0.02em] text-ink">
                  {item.name}
                </h2>

                <p className="mb-6 mt-3 text-[14px] leading-[1.6] text-ink-soft">
                  {item.description}
                </p>

                {item.price && (
                  <p className="mb-5 mt-auto text-[18px] font-semibold tracking-[-0.01em] text-ink">
                    {item.price}
                  </p>
                )}

                <a
                  href={createWhatsAppLink(
                    `Hi Multiline, I'd like details and pricing for the ${item.name}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-[46px] items-center justify-center self-start rounded-full bg-brand px-6 text-[13px] font-semibold text-white transition-colors hover:bg-brand-dark"
                >
                  <WhatsAppIcon className="mr-2 h-[15px] w-[15px]" />
                  Enquire
                </a>
              </article>
            ))}
          </div>

          <p className="mt-12 max-w-[560px] text-[14px] leading-[1.6] text-ink-soft">
            Looking for something not listed?{" "}
            <a
              href={createWhatsAppLink(
                "Hi Multiline, I'm looking for an EV charging accessory that isn't on your website."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand underline underline-offset-4 hover:text-brand-dark"
            >
              Ask our team on WhatsApp
            </a>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
