import Link from "next/link";
import { H3 } from "@/components/blog/prose";
import { NEWS_BASE_PATH } from "@/config/news";
import { SRI_LANKA_NEWS } from "@/config/news-sri-lanka";
import { SRI_LANKA_TOOLS } from "@/config/sri-lanka-tools";

// The pillar guide's link lists. Both read their registry, so a retitled story
// or tool is right here too. A test checks that every story is in one group.

export const SRI_LANKA_NEWS_GROUPS: { heading: string; slugs: string[] }[] = [
  {
    heading: "Tax and what it does to prices",
    slugs: [
      "sri-lanka-vehicle-excise-duty-january-2027",
      "sri-lanka-vehicle-customs-duty-30-percent",
      "sri-lanka-vehicle-prices-january-2027",
      "sri-lanka-hybrid-excise-duty-1500cc",
      "sri-lanka-electric-car-excise-duty-age",
      "sri-lanka-lorry-excise-duty-2027",
      "sri-lanka-vehicle-luxury-tax-threshold",
      "sri-lanka-imf-vehicle-surcharge-ends",
      "sri-lanka-budget-2027-vehicles",
      "sri-lanka-vehicle-excise-revenue-2026",
    ],
  },
  {
    heading: "Inspection, valuation and standards",
    slugs: [
      "sri-lanka-vehicle-inspection-agencies-2027",
      "sri-lanka-used-vehicle-valuation-85-percent",
      "sri-lanka-tyre-import-standards-2027",
      "sri-lanka-battery-import-levy-2027",
    ],
  },
  {
    heading: "Paying for the car and borrowing against it",
    slugs: [
      "sri-lanka-customs-exchange-rate-vehicles",
      "sri-lanka-import-advance-payment-rules",
      "sri-lanka-vehicle-loan-valuation-rules",
      "sri-lanka-policy-rate-vehicle-loans",
    ],
  },
  {
    heading: "Registration and permits",
    slugs: [
      "sri-lanka-tin-certificate-vehicle-registration",
      "sri-lanka-number-plate-backlog",
      "sri-lanka-duty-free-vehicle-permits",
    ],
  },
  {
    heading: "The market in numbers",
    slugs: [
      "sri-lanka-vehicle-registrations-november-2026",
      "sri-lanka-vehicle-import-spending-november-2026",
      "sri-lanka-electric-car-registrations-share",
      "sri-lanka-used-cars-from-japan-share",
    ],
  },
];

const LINK =
  "font-medium text-sky-600 underline decoration-sky-600/30 underline-offset-2 transition hover:decoration-sky-600";

function LinkList({
  items,
}: {
  items: { href: string; label: string; note: string }[];
}) {
  return (
    <ul className="mb-6 space-y-4">
      {items.map((item) => (
        <li
          key={item.href}
          className="text-lg font-light leading-relaxed text-zinc-600"
        >
          <Link href={item.href} className={LINK}>
            {item.label}
          </Link>
          <span className="block text-base text-zinc-500">{item.note}</span>
        </li>
      ))}
    </ul>
  );
}

export function SriLankaNewsLinks() {
  return (
    <>
      {SRI_LANKA_NEWS_GROUPS.map((group) => (
        <div key={group.heading}>
          <H3>{group.heading}</H3>
          <LinkList
            items={group.slugs.flatMap((slug) => {
              const story = SRI_LANKA_NEWS.find((a) => a.slug === slug);
              return story
                ? [
                    {
                      href: `${NEWS_BASE_PATH}/${slug}`,
                      label: story.title,
                      note: story.excerpt,
                    },
                  ]
                : [];
            })}
          />
        </div>
      ))}
    </>
  );
}

export function SriLankaToolLinks() {
  return (
    <LinkList
      items={SRI_LANKA_TOOLS.map((tool) => ({
        href: tool.path,
        label: tool.name,
        note: tool.summary,
      }))}
    />
  );
}
