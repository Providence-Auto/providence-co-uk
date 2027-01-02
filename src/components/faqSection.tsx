// Every answer is rendered as plain text, never behind a closed accordion.
//
// This section used to be a Radix accordion, which renders nothing for a
// closed item: the answers reached crawlers only inside scripts, while every
// page that uses it also emits FAQPage JSON-LD for them — structured data for
// content that isn't on the page (seo-page-rules.md T-10, T-11, T-43; CLAUDE.md
// landing pages item 9). It is used by the blog and news templates, the
// campaign landings, /b2c, the gallery and every car page, so keep it static.

import { cardColumns } from "@/lib/card-columns";
import { Reveal } from "@/components/Reveal";
import type { LandingPageConfig } from "@/config/landing-pages";

/** The general questions, shown where a page has no FAQ of its own. */
export const DEFAULT_FAQ_CATEGORIES = [
  {
    category: "Safety & Security",
    items: [
      {
        q: "How do I know my money is safe?",
        a: "Your payment is held securely and released only once the vehicle is confirmed, inspected and cleared for shipment. We've been operating for 15+ years and have long-standing relationships supplying the dealerships you already trust.",
      },
      {
        q: "What if the car isn't what was described?",
        a: "Every vehicle undergoes a full independent inspection before leaving the source country — carried out by our own team in that country, not by a broker on another continent. You receive the report, photos, and condition grading beforehand. If it doesn't match the spec, we don't ship it.",
      },
      {
        q: "What happens if the car is damaged during shipping?",
        a: "Every vehicle is covered by marine insurance for the voyage. In the unlikely event of transit damage, we run the claim with the insurer and keep you updated — you are not left to chase it alone.",
      },
      {
        q: "Is Providence Auto a registered and licensed business?",
        a: "Yes. We are a registered vehicle sourcing and export group with over 15 years of trading history and our own teams across Europe, Asia, the Middle East and Oceania, operating under all applicable international trade and export regulations in every market we export from and to.",
      },
      {
        q: "Can I speak to someone in person?",
        a: "Absolutely. Our head office is in London and you're welcome to arrange a visit, and we have our own teams in Japan, the UAE, India, Thailand, Australia and New Zealand — with more markets added as our volumes grow. Wherever your car is coming from, we can jump on a video call so you can put a face to the name. We're real people, not a faceless website.",
      },
      {
        q: "Which countries do you export vehicles from?",
        a: "We export directly from the seven countries where we have our own sourcing teams — the UK, Japan, the UAE, India, Thailand, Australia and New Zealand — and we search many more markets besides. For any given specification we compare the total landed cost across every country that can supply it, then export from where it lands cheapest for you.",
      },
    ],
  },
  {
    category: "Vehicle Quality",
    items: [
      {
        q: "How do you verify the condition of the car?",
        a: "Every vehicle gets the same multi-point physical inspection from our own team, whichever country it is exported from — mechanical condition, bodywork, underbody, electronics, interior, service history and mileage. You receive the full report and photographs before your payment is released.",
      },
      {
        q: "Can I request additional photos or a video walkaround?",
        a: "Yes. We can arrange a full video walkaround and specific close-ups of the engine bay, undercarriage, interior details, or service stamps—whatever you need to feel confident.",
      },
      {
        q: "What if I find an issue after the car arrives?",
        a: "We stand behind our sourcing. If there is a discrepancy between the documentation and the arrival condition, we work with you to resolve it. Our reputation is built on 15 years of trust.",
      },
      {
        q: "Are the cars you export accident-free?",
        a: "We do not export cars with accident histories. We provide full vehicle history, including service and ownership records. We'd rather lose a sale than deliver a surprise.",
      },
      {
        q: "Do the cars come with valid service history?",
        a: "We prioritize vehicles with documented records. If a car has an incomplete history, we disclose that upfront so you can make an informed decision.",
      },
    ],
  },
  {
    category: "Exporting & Importing",
    items: [
      {
        q: "How long does the whole process take?",
        a: "Typically 1 week to find and confirm, then 3–4 weeks for transit to your destination port. We provide a specific timeline at the quote stage.",
      },
      {
        q: "Do I need to handle any paperwork or customs forms?",
        a: "Very little, and never on your own. We prepare and file the export side ourselves — Bill of Lading, export compliance, HS codes and whatever pre-shipment inspection your country requires — and send you the completed file rather than a list of things to go and find. At your end, we ship to your destination port rather than to your door: the import entry is made in your name, and we prepare the documents, tell you exactly what happens at the port, and support you through clearance.",
      },
      {
        q: "Will the car be legal to drive in my country?",
        a: "We advise on compliance and registration requirements before you commit. We'll flag any necessary modifications (lighting, emissions) upfront so there are no surprises.",
      },
      {
        q: "How do I track my vehicle during shipping?",
        a: "You'll receive real-time updates at every stage: sourced, inspected, loaded, in transit, and port arrival. You'll always know exactly where your car is.",
      },
      {
        q: "What costs are included in your quote?",
        a: "Our quote includes the vehicle price, inspection, shipping, insurance, and export docs. We also outline destination-side costs like duty and taxes so you see the full picture.",
      },
      {
        q: "What payment methods do you accept?",
        a: "We accept bank transfers with full invoicing. Deposits can also be taken securely online via Stripe. You'll have a complete paper trail from start to finish.",
      },
    ],
  },
];

const DEFAULT_FAQ_CONFIG: LandingPageConfig["faqs"] = {
  title: "Frequently Asked Questions",
  subtitle:
    "Everything you need to know about our global direct import network.",
  categories: DEFAULT_FAQ_CATEGORIES,
};

type FAQSectionProps = {
  data?: LandingPageConfig["faqs"];
};

export default function FAQSection({
  data = DEFAULT_FAQ_CONFIG,
}: FAQSectionProps) {
  return (
    <section className="bg-[#FAFAFA] px-6 py-16 md:py-20 border-t border-black/5">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <Reveal y={30} duration={0.8} className="mb-10 text-center">
          <h2 className="mb-3 text-3xl font-bold tracking-tighter text-balance md:text-5xl">
            {data.title}
          </h2>
          <p className="text-lg text-zinc-600">{data.subtitle}</p>
        </Reveal>

        {/* Categories */}
        <div className="space-y-12">
          {data.categories.map((section, idx) => (
            <Reveal
              key={section.category}
              y={20}
              duration={0.5}
              delay={idx * 0.1}
            >
              {/* A label, not a heading: the questions are the H3s under the
                  section's H2, so the outline never skips a level. */}
              <p className="mb-4 text-sm font-medium text-zinc-600">
                {section.category}
              </p>

              <div
                className={`grid gap-x-10 gap-y-7 ${cardColumns(section.items.length)}`}
              >
                {section.items.map((faq) => (
                  <div key={faq.q} className="border-t border-black/15 pt-5">
                    <h3 className="mb-2 text-lg font-bold tracking-tight text-pretty text-black">
                      {faq.q}
                    </h3>
                    <p className="text-base leading-relaxed text-zinc-600">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
