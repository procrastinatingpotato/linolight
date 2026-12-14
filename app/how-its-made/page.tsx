import type { Metadata } from "next";
import Link from "next/link";
import { Motif } from "@/components/Motif";
import { CarveReveal } from "@/components/CarveReveal";
import { CutLine, StepIcon, steps } from "@/components/Bits";

export const metadata: Metadata = {
  title: "How it's made",
  description: "How a Lino & Light design goes from sketch to carved block to hand-pulled print on paper, cloth and candle labels.",
};

const block = { ink: "#5A4A33", accent: "#5A4A33", paper: "#B49A76" };

export default function HowPage() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <p className="eyebrow">How it&apos;s made</p>
          <h1>Cut once. Printed by hand, every time.</h1>
          <p className="lede">
            Linocut is a relief print. Whatever is carved away stays the colour of the paper; whatever is left standing
            takes the ink.
          </p>
          <CutLine />
        </div>
      </div>

      <section className="section" aria-labelledby="mirror-title">
        <div className="wrap split">
          <div className="prose">
            <p className="eyebrow">The block is a mirror</p>
            <h2 id="mirror-title">Everything is carved backwards</h2>
            <p>
              A block prints in reverse, so each design is traced onto the lino flipped left to right. Words are cut
              back to front. A mistake can&apos;t be undone: once lino is cut away, it&apos;s gone.
            </p>
            <p>That is also why no two prints are exactly alike. The ink, the pressure and the paper all change a little each time.</p>
          </div>
          <div className="mirror-demo">
            <figure>
              <CarveReveal className="block" ink="#8E7656" passes={6}>
                <Motif id="rickshaw" inks={block} mirrored label="The carved block, mirrored" />
              </CarveReveal>
              <figcaption>The carved block</figcaption>
            </figure>
            <span className="mirror-demo__arrow" aria-hidden="true">
              →
            </span>
            <figure>
              <div className="print">
                <Motif id="rickshaw" label="The finished print" />
              </div>
              <figcaption>The finished print</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section section--ink" aria-labelledby="steps-title">
        <div className="wrap">
          <div className="section__head">
            <h2 id="steps-title">From sketch to signed print</h2>
            <p>A block takes one to three days to carve. Printing a full edition takes another day.</p>
          </div>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.id} className="step">
                <StepIcon id={s.id} />
                <span className="step__num">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="cloth-title">
        <div className="wrap split">
          <div className="prose">
            <p className="eyebrow">Paper, cloth and candles</p>
            <h2 id="cloth-title">The same block, many surfaces</h2>
            <p>
              Prints are pulled on handmade cotton-rag paper. Cards and gift wrap use off-white card and recycled kraft.
            </p>
            <p>
              For totes, cushion covers and tea towels we switch to fabric ink and press the block onto cotton by hand.
              Each piece is heat-set so the print survives the wash.
            </p>
            <p>
              Smaller blocks are carved as tiles and repeated across the cloth, which is how a single marigold becomes a
              whole cushion cover.
            </p>
            <p>
              For candles, the block is printed on a paper label that wraps a reusable glass jar. The soy wax is poured
              by hand in small batches and left to cure for two weeks before it ships.
            </p>
          </div>
          <div className="prose">
            <p className="eyebrow">Editions</p>
            <h2>Why prints are numbered</h2>
            <p>
              Art prints come in editions of 20 to 30. Each one is signed and numbered, like 7/30. When an edition sells
              out, that block is retired from printing on paper.
            </p>
            <p>
              <Link href="/shop?type=print" className="btn btn--ink" style={{ marginTop: 8 }}>
                See the current editions
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="section section--stone" aria-labelledby="care-title">
        <div className="wrap split">
          <div className="prose">
            <h2 id="care-title">Caring for your pieces</h2>
          </div>
          <div className="faq">
            <details>
              <summary>Prints</summary>
              <p>Frame behind glass and keep out of direct sun. Handle by the edges; the ink sits on the surface of the paper.</p>
            </details>
            <details>
              <summary>Totes, cushion covers and tea towels</summary>
              <p>Wash cold, inside out, with mild detergent. No bleach. Dry in the shade and iron on the reverse.</p>
            </details>
            <details>
              <summary>Candles</summary>
              <p>
                Trim the wick to about 5 mm before each burn and burn for up to 4 hours at a time. On the first burn, let
                the melted wax reach the edge of the jar. Never leave a lit candle alone, and keep it away from children,
                pets and curtains. Once the wax is gone, wash the jar and use it again.
              </p>
            </details>
            <details>
              <summary>Notebooks and cards</summary>
              <p>Keep them dry. The covers are printed by hand, so small marks and texture are part of the piece.</p>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
