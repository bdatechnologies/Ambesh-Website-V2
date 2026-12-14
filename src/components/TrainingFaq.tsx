import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Minus, MessageCircle, Plus } from "lucide-react";
import { Reveal } from "@/components/Reveal";

/**
 * Training FAQ. Every answer is in the server-rendered HTML (collapsed with
 * `hidden`, not removed) so search engines and AI systems can read it, and
 * the FAQPage JSON-LD on /training is generated from this same list.
 */
export const TRAINING_FAQS: { q: string; a: string }[] = [
  {
    q: "Does Ambesh conduct customised corporate AI training?",
    a: "Yes. Training can be designed around an organisation's industry, department, audience capabilities and learning objectives.",
  },
  {
    q: "Is the training suitable for non-technical professionals?",
    a: "Yes. Programmes are designed for professionals without a technical background. At Landmark Group in Dubai, professionals from marketing, product, media, communications and finance built working automations during an eight-hour workshop.",
  },
  {
    q: "Can Ambesh train senior management and CXOs?",
    a: "Yes. The AI for Leaders programme is designed for CXOs, directors and senior management, and covers AI opportunities, risks, investments and organisational adoption.",
  },
  {
    q: "Which AI tools are covered?",
    a: "Tools are chosen around the audience and the learning objectives. Sessions typically use widely available generative AI assistants, and automation workshops have used n8n. The tools for each programme are agreed in the training proposal.",
  },
  {
    q: "Can you provide implementation support after training?",
    a: "Yes, as a separate engagement. Organisations can explore workflow automation, custom AI solutions and connected business systems through BDA Technologies. Scope and deliverables are agreed separately from training.",
  },
  {
    q: "Does Ambesh conduct international training?",
    a: "Yes. Ambesh has delivered training in Dubai and has trained professionals from Tanzanian and Sudanese institutions in India. International engagements depend on availability and agreed logistics.",
  },
  {
    q: "How much does corporate AI training cost?",
    a: "Fees depend on the programme, audience size, duration, location and level of customisation. Share your requirements to receive a proposal.",
  },
  {
    q: "Can we request a training proposal?",
    a: "Yes. Use the training enquiry form to share your audience, objectives, location, preferred dates and expected outcomes. The proposal confirms scope, availability and pricing.",
  },
];

export function TrainingFaq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative bg-canvas py-14 md:py-24 lg:py-32">
      <div className="container-edit">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow flex items-center gap-2">
              <MessageCircle className="h-3.5 w-3.5" /> FAQ
            </p>
            <h2 className="mt-4 font-display text-4xl font-extrabold tracking-[-0.03em] text-ink md:text-5xl">
              Frequently asked <span className="font-serif italic text-accent">questions.</span>
            </h2>
            <p className="mt-5 text-[15px] text-ink-soft">
              Still deciding?{" "}
              <Link
                to="/why-ambesh"
                className="font-semibold text-ink underline decoration-accent/40 underline-offset-4 hover:text-accent"
              >
                See why organisations work with Ambesh
              </Link>
              .
            </p>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-8">
            <ul className="divide-y divide-rule border-y border-rule">
              {TRAINING_FAQS.map((f, i) => (
                <li key={f.q}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(open === i ? null : i)}
                      aria-expanded={open === i}
                      aria-controls={`training-faq-${i}`}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-accent"
                    >
                      <span className="text-base font-semibold text-ink md:text-lg">{f.q}</span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-rule bg-canvas">
                        {open === i ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </button>
                  </h3>
                  <div id={`training-faq-${i}`} className="pb-5 pr-12" hidden={open !== i}>
                    <p className="text-[15px] leading-[1.7] text-ink-soft md:text-base">{f.a}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
