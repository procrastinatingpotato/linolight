import type { Metadata } from "next";
import { Motif } from "@/components/Motif";
import { CutLine } from "@/components/Bits";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Gifting and bulk orders",
  description: "Custom linocut card sets, printed totes, candles and gift boxes for Diwali, weddings and corporate gifting.",
};

const offers = [
  {
    motif: "marigold" as const,
    title: "Festival and corporate gifts",
    text: "Card sets, candles, totes and gift boxes for your team or clients, with your message on a printed card. Best ordered by early September for Diwali.",
  },
  {
    motif: "lotus" as const,
    title: "Weddings",
    text: "Invitation inserts, thank-you cards, return-gift totes and candles printed from one design, in black ink on the paper or cloth you choose.",
  },
  {
    motif: "chai" as const,
    title: "A block of your own",
    text: "A custom carving of your logo, home or a favourite place, printed on whatever you choose. The block is yours to keep.",
  },
];

export default function GiftingPage() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <p className="eyebrow">Gifting and bulk orders</p>
          <h1>Gifts that were carved for the occasion</h1>
          <p className="lede">
            Small-batch orders for companies, families and events. Tell us what you have in mind and we&apos;ll reply with
            ideas, a timeline and a quote.
          </p>
          <CutLine />
        </div>
      </div>

      <section className="section" aria-labelledby="offers-title">
        <div className="wrap">
          <h2 id="offers-title" className="sr-only">
            What we can make
          </h2>
          <div className="offer-grid">
            {offers.map((o) => (
              <article key={o.title} className="offer">
                <Motif id={o.motif} />
                <h3>{o.title}</h3>
                <p>{o.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--stone" aria-labelledby="enquire-title">
        <div className="wrap split">
          <div className="prose">
            <h2 id="enquire-title">Start an enquiry</h2>
            <p>Orders usually start at 25 pieces. Custom blocks need about three weeks from sign-off to delivery.</p>
            <p>Every quote includes a printed sample before the full run.</p>
          </div>
          <EnquiryForm
            subject="Gifting enquiry"
            submitLabel="Send enquiry"
            fields={[
              { name: "name", label: "Your name", required: true },
              { name: "company", label: "Company or family name" },
              { name: "email", label: "Email", type: "email", required: true },
              { name: "phone", label: "Phone or WhatsApp", type: "tel" },
              {
                name: "occasion",
                label: "Occasion",
                options: ["Diwali or festival gifting", "Corporate gifting", "Wedding", "Custom block", "Something else"],
                required: true,
              },
              { name: "quantity", label: "Roughly how many pieces?", type: "number" },
              { name: "date", label: "Needed by", type: "date", full: true },
              { name: "message", label: "Tell us about it", textarea: true, full: true },
            ]}
          />
        </div>
      </section>
    </>
  );
}
