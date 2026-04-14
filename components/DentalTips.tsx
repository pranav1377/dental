"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ChevronDown, BookOpen } from "lucide-react";

const tips = [
  {
    tag: "Oral Hygiene",
    title: "How Often Should You Visit a Dentist in Chennai?",
    summary:
      "Most people skip dental visits until something hurts — but prevention is always better than cure.",
    content:
      "Dentists recommend a check-up and professional cleaning at least every 6 months. Regular visits to a dental clinic in Puzhal or Chennai allow early detection of cavities, gum disease, and oral cancer — all of which are far easier and cheaper to treat when caught early. Children, elderly patients, and those with diabetes or gum disease may need visits every 3–4 months. At Care N Cure, our dentist will assess your risk and recommend the right schedule for you.",
    color: "bg-sky-50 border-sky-100 text-sky-700",
  },
  {
    tag: "Root Canal",
    title: "Root Canal Treatment in Chennai — What to Expect",
    summary:
      "Root canal treatment has an undeserved reputation for being painful. Here's the truth.",
    content:
      "Modern root canal treatment (RCT) at dental clinics in Chennai is virtually painless thanks to advanced local anaesthesia and rotary endodontic instruments. The procedure typically takes 60–90 minutes and involves removing the infected pulp, shaping the root canals, and sealing them. After RCT, a dental crown is usually placed to protect the tooth. Most patients return to normal activities the same day. At Care N Cure, Puzhal, we have performed hundreds of successful root canals with minimal discomfort.",
    color: "bg-rose-50 border-rose-100 text-rose-700",
  },
  {
    tag: "Dental Implants",
    title: "Are Dental Implants Worth It? A Guide for Chennai Patients",
    summary:
      "Missing a tooth? Here's why dental implants are the best long-term investment for your smile.",
    content:
      "Dental implants are titanium posts placed in the jawbone that act as artificial tooth roots. Once healed, a custom crown is attached — creating a permanent, natural-looking replacement. Unlike dentures, implants don't slip or require adhesive. Unlike dental bridges, they don't require grinding down healthy adjacent teeth. With proper care, implants can last a lifetime. For patients in Puzhal and Chennai looking for a permanent solution to tooth loss, implants offer the best functional and aesthetic outcome. Call Care N Cure at 080563 90607 for a free implant consultation.",
    color: "bg-primary-50 border-primary-100 text-primary-700",
  },
  {
    tag: "Prevention",
    title: "5 Daily Habits for Healthy Teeth — Dentist-Approved Tips",
    summary:
      "Simple habits practised daily can prevent 90% of common dental problems.",
    content:
      "1. Brush twice daily with a soft-bristled toothbrush and fluoride toothpaste for 2 minutes. 2. Floss once a day to remove plaque from between teeth where brushes can't reach. 3. Limit sugary and acidic foods and drinks — they erode enamel and feed cavity-causing bacteria. 4. Drink plenty of water, especially fluoridated tap water, to strengthen enamel. 5. Replace your toothbrush every 3 months. And remember — visit your dentist in Chennai every 6 months even if you feel no pain. Early intervention saves teeth and money.",
    color: "bg-teal-50 border-teal-100 text-teal-700",
  },
];

export default function DentalTips() {
  const [open, setOpen] = useState<number | null>(null);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section
      id="dental-tips"
      className="section-padding bg-neutral-50"
      ref={ref}
      aria-label="Dental health tips and guides"
    >
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <p className="section-label mb-3">Resources</p>
          <h2 className="section-title mb-4">
            Dental Health Guide — Chennai &amp; Puzhal
          </h2>
          <p className="section-sub">
            Expert answers to common dental questions from our dentist in
            Puzhal. Learn about treatments, costs, and oral hygiene tips.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {tips.map((tip, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-white border border-neutral-100 rounded-2xl shadow-soft overflow-hidden"
              itemScope
              itemType="https://schema.org/Article"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-start gap-4 p-5 text-left hover:bg-neutral-50 transition-colors"
                aria-expanded={open === i}
              >
                <div
                  className={`flex-shrink-0 mt-0.5 w-8 h-8 rounded-lg flex items-center justify-center border ${tip.color}`}
                >
                  <BookOpen size={15} />
                </div>
                <div className="flex-1 min-w-0">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-widest mb-1 inline-block ${tip.color} px-2 py-0.5 rounded-full border`}
                  >
                    {tip.tag}
                  </span>
                  <h3
                    className="font-bold text-neutral-900 text-sm sm:text-base leading-snug mb-1"
                    itemProp="headline"
                  >
                    {tip.title}
                  </h3>
                  <p className="text-xs text-neutral-500">{tip.summary}</p>
                </div>
                <ChevronDown
                  size={18}
                  className={`text-neutral-400 flex-shrink-0 mt-1 transition-transform duration-200 ${
                    open === i ? "rotate-180" : ""
                  }`}
                />
              </button>

              {open === i && (
                <div className="px-5 pb-5 pt-0">
                  <div className="border-t border-neutral-100 pt-4">
                    <p
                      className="text-sm text-neutral-600 leading-relaxed"
                      itemProp="text"
                    >
                      {tip.content}
                    </p>
                  </div>
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
