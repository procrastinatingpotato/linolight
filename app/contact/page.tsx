import type { Metadata } from "next";
import { CutLine } from "@/components/Bits";
import { EnquiryForm } from "@/components/EnquiryForm";
import { rupees } from "@/lib/products";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Lino & Light, and read about shipping, returns and orders.",
};

export default function ContactPage() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <p className="eyebrow">Contact</p>
          <h1>Say hello to the studio</h1>
          <p className="lede">Questions about an order, a print or a collaboration? Write to us and we&apos;ll reply within two working days.</p>
          <CutLine />
        </div>
      </div>

      <section className="section" aria-labelledby="write-title">
        <div className="wrap split">
          <div className="prose">
            <h2 id="write-title">Write to us</h2>
            <p>
              Email <a href={`mailto:${site.email}`}>{site.email}</a>, or follow the carving on Instagram at{" "}
              <a href={`https://instagram.com/${site.instagram}`} target="_blank" rel="noopener noreferrer">
                @{site.instagram}
              </a>
              .
            </p>
          </div>
          <EnquiryForm
            subject="Message from the website"
            submitLabel="Send message"
            fields={[
              { name: "name", label: "Your name", required: true },
              { name: "email", label: "Email", type: "email", required: true },
              { name: "order", label: "Order number (if any)", full: true },
              { name: "message", label: "Message", textarea: true, full: true, required: true },
            ]}
          />
        </div>
      </section>

      <section id="shipping" className="section section--stone" aria-labelledby="ship-title">
        <div className="wrap split">
          <div className="prose">
            <h2 id="ship-title">Shipping and returns</h2>
            <p>We ship across India from our home studio.</p>
          </div>
          <div className="faq">
            <details open>
              <summary>How much is shipping?</summary>
              <p>
                Free on orders above {rupees(site.freeShippingAbove)}. Below that, shipping is a flat {rupees(site.flatShipping)}.
              </p>
            </details>
            <details>
              <summary>How long will my order take?</summary>
              <p>Orders leave the studio in 2 to 3 days. Delivery usually takes 3 to 7 days more, depending on your city.</p>
            </details>
            <details>
              <summary>How are prints packed?</summary>
              <p>Flat, between card, in a rigid mailer, so they arrive without creases.</p>
            </details>
            <details>
              <summary>Will candles melt in transit?</summary>
              <p>
                Soy wax softens in strong heat, so candles are packed upright with padding and shipped early in the week to
                avoid sitting in a warehouse over the weekend. If one arrives melted or cracked, we&apos;ll replace it.
              </p>
            </details>
            <details>
              <summary>Can I return something?</summary>
              <p>
                If a piece arrives damaged, send a photo within 48 hours of delivery and we&apos;ll replace it or refund you.
                Because every piece is made by hand, small variations in ink are not treated as faults.
              </p>
            </details>
            <details>
              <summary>Do you ship outside India?</summary>
              <p>Not yet. International shipping is planned; sign up below to hear when it opens.</p>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
