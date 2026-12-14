"use client";

import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  CheckCircle2,
  FileSpreadsheet,
  Globe,
  Mail,
  Phone,
} from "lucide-react";
import Link from "next/link";
import { iconForCategory } from "@/lib/category-icons";
import {
  getCategoryDescriptionText,
  parseCategoryDescription,
} from "@/lib/category-description";
import {
  categoryHref,
  publicCategoriesQueryOptions,
} from "@/lib/public-categories";
import MarketingPageHero from "../../_components/marketing-page-hero";
import { marketingStyles as styles } from "../../_components/marketing-styles";

const deliveryChannels = [
  {
    icon: Globe,
    title: "Internet Opt-In Leads",
    description:
      "Prospects actively searching online for foreclosure, debt, or mortgage relief—delivered in real time via email and CSV/Excel.",
  },
  {
    icon: Phone,
    title: "Call Center Live Transfers",
    description:
      "Our 100+ seat Huntington Beach call center contacts and pre-qualifies homeowners before transferring them directly to your team.",
  },
  {
    icon: Mail,
    title: "Turnkey Direct Mail",
    description:
      "Full-service county record pulling, mailer design, printing, and mailing—built to deliver predictable response and call volume.",
  },
  {
    icon: FileSpreadsheet,
    title: "Targeted Data Lists",
    description:
      "Verified public court records and county filings formatted in CSV or Excel, ready to import straight into your CRM or dialer.",
  },
];

const targetingHighlights = [
  "State, county, city, or ZIP code targeting",
  "Filing date range (recent filings vs. aged inventory)",
  "Estimated property value and equity position",
  "Property type (single-family, multi-family, condo, townhouse)",
  "Shared or exclusive lead availability options",
  "Verified phone numbers and email contact data",
];

const CategoryGridSkeleton = () => (
  <div
    aria-label="Loading lead types"
    className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
  >
    {Array.from({ length: 6 }, (_, index) => (
      <article
        key={index}
        aria-hidden="true"
        className={`flex min-h-[250px] animate-pulse flex-col ${styles.card}`}
      >
        <div className="size-12 rounded-xl bg-[#d1e4f6]" />
        <div className="mt-5 h-6 w-2/3 rounded bg-[#e8edf4]" />
        <div className="mt-3 h-4 w-full rounded bg-[#edf1f6]" />
        <div className="mt-2 h-4 w-5/6 rounded bg-[#edf1f6]" />
        <div className="mt-auto h-10 w-36 rounded-[8px] bg-[#e8edf4]" />
      </article>
    ))}
  </div>
);

const AllLeadTypesContainer = () => {
  const { data: categories = [], isLoading, isError, refetch } = useQuery(
    publicCategoriesQueryOptions,
  );

  return (
    <main>
      <MarketingPageHero title="All Lead Types" accent="Lead Types" />

      <section className={styles.section} aria-labelledby="all-lead-types-heading">
        <div className={styles.container}>
          <header className="mx-auto max-w-3xl text-center">
            <p className={styles.label}>Lead Categories</p>
            <h2 id="all-lead-types-heading" className={`mt-3 ${styles.heading}`}>
              Real Estate &amp; Financial Lead Types
            </h2>
            <p className={`mt-3 ${styles.body}`}>
              Explore every lead category offered by Foreclosure Gold. Select a
              category below to review how those leads are sourced, filtered,
              and delivered for your business.
            </p>
          </header>

          {isLoading && <CategoryGridSkeleton />}

          {isError && (
            <div
              role="alert"
              className="mx-auto mt-8 max-w-xl rounded-xl border border-[#f1c5c5] bg-[#fff7f7] px-6 py-8 text-center"
            >
              <h3 className="text-lg font-bold text-[#8c311e]">
                Lead types could not be loaded
              </h3>
              <p className="mt-2 text-sm text-[#5d3830]">
                Please check your connection and try again.
              </p>
              <button
                type="button"
                onClick={() => void refetch()}
                className="mt-5 inline-flex h-10 items-center justify-center rounded-[7px] bg-[#104170] px-5 text-sm font-bold text-white transition hover:bg-[#0b3b65] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#104170] focus-visible:ring-offset-2"
              >
                Try again
              </button>
            </div>
          )}

          {!isLoading && !isError && categories.length === 0 && (
            <div className="mx-auto mt-8 max-w-xl rounded-xl border border-dashed border-[#b7c9dc] bg-[#f7fbff] px-6 py-8 text-center">
              <h3 className="text-lg font-bold text-[#104170]">
                No lead types are available
              </h3>
              <p className="mt-2 text-sm text-[#38526e]">
                Please check back soon for available marketplace categories.
              </p>
            </div>
          )}

          {!isLoading && !isError && categories.length > 0 && (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category) => {
                const Icon = iconForCategory(category.name);
                const description = getCategoryDescriptionText(
                  parseCategoryDescription(category.description),
                );

                return (
                  <article
                    key={category.id}
                    className={`flex min-h-[260px] flex-col transition hover:border-[#bcd8f2] hover:shadow-md ${styles.card}`}
                  >
                    <span className={styles.icon}>
                      <Icon aria-hidden="true" size={22} />
                    </span>
                    <h3 className={`mt-5 ${styles.subheading}`}>
                      {category.name}
                    </h3>
                    <p className={`mt-2 line-clamp-3 ${styles.body}`}>
                      {description ||
                        "Explore verified lead opportunities and targeting options in this category."}
                    </p>
                    <div className="mt-auto pt-6">
                      <Link
                        href={categoryHref(category.id)}
                        className="inline-flex h-10 items-center gap-2 rounded-[8px] bg-[#104170] px-4 text-sm font-bold text-white transition hover:bg-[#0d345a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#104170] focus-visible:ring-offset-2"
                      >
                        Find Leads
                        <ArrowRight aria-hidden="true" size={16} />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section
        className="bg-[#f4f8fc] py-10 lg:py-[60px]"
        aria-labelledby="delivery-methods-heading"
      >
        <div className={styles.container}>
          <header className="mx-auto max-w-2xl text-center">
            <p className={styles.label}>Delivery Options</p>
            <h2 id="delivery-methods-heading" className={`mt-3 ${styles.heading}`}>
              How Our Leads Are Delivered
            </h2>
            <p className={`mt-3 ${styles.body}`}>
              Choose the lead generation and delivery method that fits your
              sales process, market coverage, and volume goals.
            </p>
          </header>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {deliveryChannels.map(({ icon: Icon, title, description }) => (
              <article key={title} className={`flex flex-col ${styles.card}`}>
                <span className={styles.icon}>
                  <Icon aria-hidden="true" size={22} />
                </span>
                <h3 className={`mt-4 ${styles.subheading}`}>{title}</h3>
                <p className={`mt-2 ${styles.body}`}>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="targeting-options-heading">
        <div className={styles.container}>
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-10">
            <div>
              <p className={styles.label}>Precision Filtering</p>
              <h2 id="targeting-options-heading" className={`mt-3 ${styles.heading}`}>
                Filter Leads to Match Your Exact Market
              </h2>
              <p className={`mt-3 max-w-2xl ${styles.body}`}>
                Since 2008, Foreclosure Gold has compiled public court records,
                county filings, and opt-in consumer inquiries so real estate
                investors, agents, lenders, and financial professionals can
                focus on high-intent prospects.
              </p>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {targetingHighlights.map((item) => (
                  <li
                    key={item}
                    className={`flex items-start gap-2.5 ${styles.body}`}
                  >
                    <CheckCircle2
                      aria-hidden="true"
                      size={18}
                      className="mt-1 shrink-0 text-[#05976a]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <aside className={`text-center ${styles.card}`}>
              <h3 className={styles.subheading}>Need a Custom Quote?</h3>
              <p className={`mt-2 ${styles.body}`}>
                Speak with our lead specialists for volume pricing and current
                availability in your target counties.
              </p>
              <Link href="/sign-up" className={`mt-5 w-full ${styles.primaryButton}`}>
                Create Free Account
              </Link>
              <Link
                href="/contact-us"
                className="mt-3 inline-flex h-11 w-full items-center justify-center rounded-[8px] border border-[#bcd8f2] bg-white px-4 text-sm font-bold text-[#104170] transition hover:bg-[#f4f7fb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#104170] focus-visible:ring-offset-2"
              >
                Contact Us
              </Link>
              <a
                href="tel:+19496301858"
                className="mt-4 inline-flex items-center gap-2 rounded text-sm font-bold text-[#104170] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#104170]"
              >
                <Phone aria-hidden="true" size={18} />
                (949) 630-1858
              </a>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
};

export default AllLeadTypesContainer;
