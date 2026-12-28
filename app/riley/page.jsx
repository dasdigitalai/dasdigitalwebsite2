import { ArrowRight, Check, Phone, PhoneCall } from "lucide-react";
import LeadForm from "../_components/LeadForm";
import RileyDemo from "../_components/RileyDemo";
import { PRO_PLAN } from "../_components/proPlan";
import { AREA_SERVED, CONTACT, PROVIDER, RILEY_PHONE, SITE_URL, breadcrumbs } from "../_components/site";
import MissedCallCalculator from "./MissedCallCalculator";

// Landing page for one offer (AI Receptionist Pro), for ads and outreach. On purpose it has no
// site menu, and TickerBar stays off this page, so the only choices are: try Riley or get set up.
const path = "/riley";
const description = `Riley answers your calls 24/7, books the job and texts you the details. For South Florida service businesses. Setup $${PRO_PLAN.setup}, then $${PRO_PLAN.monthly} a month.`;

export const metadata = {
  title: "Riley: The AI Receptionist That Books Jobs",
  description,
  alternates: { canonical: path },
  openGraph: { title: "You’re on a job. Riley’s booking the next one.", description, url: path, type: "website" },
};

const BENEFITS = [
  { title: "Jobs on the calendar while you work", desc: "Riley answers in your business’s name, day or night, and books the appointment on the call." },
  { title: "Emergencies you see first", desc: "A leak or a dead AC gets marked urgent. You get a text with who called, what’s wrong and where." },
  { title: "Callers who know you got it", desc: "Each caller gets a text confirming you have their request, so they can stop dialing around." },
  { title: "Estimates that don’t go cold", desc: "People who asked for a price hear from you again, without you having to remember." },
  { title: "Reviews from finished jobs", desc: "Customers get a text asking for a review after the work is done." },
  { title: "Every lead in one list", desc: "Names, numbers and requests go into one sheet. No sticky notes, no half-heard voicemails." },
];

const INCLUDED = [
  "Setup done for you, tested with you before launch",
  "Calls answered 24/7 in English or Spanish",
  "Booking, urgent alerts and text summaries",
  "Estimate follow-up and review requests",
  `Up to ${PRO_PLAN.minutes} call minutes a month, then ${PRO_PLAN.extraMinute} a minute`,
  "You keep your phone number",
];

const GUARANTEE_TERMS = [
  "All your calls forward to Riley for the full 30 days.",
  "At least 40 real calls come through. Test calls don’t count.",
  "A booked job is an appointment confirmed in your records from a call Riley handled.",
  "We guarantee bookings, not sales or revenue.",
];

const STEPS = [
  { title: "Try to stump her.", desc: "Call Riley like a customer would. Ask about hours, prices or an emergency." },
  { title: "Tell us how you work.", desc: "Your services, hours, area and how you like calls handled. We build Riley around that." },
  { title: "Test it, then switch it on.", desc: "You hear it first. When you’re happy, we forward your number and your 30 days begin." },
];

const FAQS = [
  { q: "Will callers know it’s AI?", a: "Riley sounds natural, and we can have her introduce herself as your assistant. Call the demo and judge for yourself." },
  { q: "Can I still answer my own phone?", a: "Yes. Riley can pick up after a few rings, after hours or all the time. The five-job guarantee does need every call forwarded for the first 30 days." },
  { q: "Do I need a new number?", a: "Usually not. We forward the number you already have." },
  { q: "What if I want to stop?", a: "It’s month to month, so give us 30 days’ notice and you’re done. You own what we set up." },
];

const h2 = "text-balance text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-[42px]";
const onDark = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffd54a]";

export default function Page() {
  const url = `${SITE_URL}${path}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "AI Receptionist Pro",
      serviceType: "AI receptionist",
      url,
      description,
      areaServed: AREA_SERVED,
      provider: PROVIDER,
      offers: [
        { "@type": "Offer", name: "Monthly plan", priceSpecification: { "@type": "UnitPriceSpecification", price: String(PRO_PLAN.monthly), priceCurrency: "USD", unitCode: "MON" } },
        { "@type": "Offer", name: "One-time setup", price: String(PRO_PLAN.setup), priceCurrency: "USD" },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    breadcrumbs([{ name: "Riley", href: path }]),
  ];

  return (
    <div className="min-h-screen bg-white text-[17px] leading-relaxed text-[#1b1030]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="bg-[#4a1482] text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 px-4 py-3 sm:px-6">
          <a href="/" aria-label="DAS DigitalAI home" className={`flex min-h-11 items-center gap-2.5 font-brand text-lg font-bold ${onDark}`}>
            <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
              <rect width="34" height="34" rx="8" fill="#fff" />
              <path d="M19 5 9 19h7l-1.5 10L25 14.5h-7z" fill="#7e22ce" />
            </svg>
            DAS DigitalAI
          </a>
          <a href={`tel:${RILEY_PHONE.tel}`} className={`flex min-h-11 items-center text-base font-semibold hover:underline ${onDark}`}>
            Call Riley: {RILEY_PHONE.display}
          </a>
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <section className="bg-[#4a1482] text-white">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-8 sm:px-6 sm:pb-20 sm:pt-12 lg:grid-cols-2 lg:gap-14">
            <div>
              <h1 className="text-balance text-[38px] font-extrabold leading-[1.05] tracking-tight sm:text-[56px]">You’re on a job. Riley’s booking the next one.</h1>
              <p className="mt-6 max-w-xl text-lg text-[#eadcf8]">
                Riley is the AI receptionist for South Florida service businesses. She picks up when you can’t, in English or Spanish, puts the job on your calendar and texts you the details.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a href="#try-riley" className={`inline-flex min-h-[54px] items-center justify-center rounded-lg bg-[#ffd54a] px-7 font-bold text-[#1b1030] hover:bg-[#ffe07a] ${onDark}`}>Talk to Riley free</a>
                <a href="#price" className={`inline-flex min-h-[54px] items-center justify-center rounded-lg border-2 border-[#b98ae0] px-6 font-semibold hover:bg-white/10 ${onDark}`}>See the price</a>
              </div>
              <p className="mt-5 text-[15px] text-[#d9c3ee]">Talk from your browser, or call {RILEY_PHONE.display}. No signup.</p>
            </div>

            <figure>
              <div className="flex flex-col gap-3.5 rounded-2xl bg-white p-5 text-base leading-normal text-[#1b1030] sm:p-6">
                <div className="flex items-center justify-between gap-3 border-b border-[#e6dcef] pb-3.5">
                  <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-purple-700 text-white"><Phone className="h-5 w-5" aria-hidden="true" /></span>
                    <div>
                      <p className="font-bold">Riley picked up</p>
                      <p className="text-sm text-[#5d4f70]">Tuesday, 7:42 PM</p>
                    </div>
                  </div>
                  <p className="text-sm font-semibold text-[#5d4f70]">1 min 48 sec</p>
                </div>
                <p className="max-w-[86%] self-start rounded-2xl bg-[#f1eaf7] px-4 py-2.5"><span className="sr-only">Caller: </span>My AC quit and it’s 84 in here. Can someone come out?</p>
                <p className="max-w-[86%] self-end rounded-2xl bg-purple-700 px-4 py-2.5 text-white"><span className="sr-only">Riley: </span>I’m sorry, that’s miserable. I have tomorrow at 8 AM. What’s the address?</p>
                <p className="max-w-[86%] self-start rounded-2xl bg-[#f1eaf7] px-4 py-2.5"><span className="sr-only">Caller: </span>8 works. I’m in Lake Worth.</p>
                <div className="rounded-2xl bg-[#ffd54a] px-5 py-4">
                  <p className="text-sm font-semibold">Text to you, 7:44 PM</p>
                  <p className="text-xl font-extrabold leading-snug">Booked: no cooling, Wed 8 AM</p>
                  <p className="text-[15px]">Marked urgent. Name, number and address inside.</p>
                </div>
              </div>
              <figcaption className="mt-2.5 text-sm text-[#d9c3ee]">Example call, for illustration.</figcaption>
            </figure>
          </div>
        </section>

        <MissedCallCalculator />

        <RileyDemo className="pt-16 sm:pt-20" />

        {/* Benefits */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className={`max-w-2xl ${h2}`}>What you get back when the phone is covered</h2>
            <div className="mt-10 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
              {BENEFITS.map((b) => (
                <div key={b.title} className="border-t-[3px] border-purple-700 pt-4">
                  <h3 className="text-xl font-bold leading-snug">{b.title}</h3>
                  <p className="mt-2 text-[#46385a]">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Price and guarantee */}
        <section id="price" className="bg-[#f1eaf7] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className={h2}>Get set up for half off</h2>
            <p className="mt-3.5 max-w-2xl text-[#46385a]">One setup fee, one monthly price, no long contract. Your first month starts when Riley goes live, not when you pay for setup.</p>
            <div className="mt-10 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
              <div className="flex flex-col rounded-2xl bg-white p-6 sm:p-9">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
                  <p className="text-7xl font-extrabold leading-none tracking-tighter">${PRO_PLAN.setup}</p>
                  <div>
                    <p className="font-bold">one-time setup</p>
                    <p className="mt-1 flex flex-wrap items-center gap-2.5 font-semibold text-[#5d4f70]">
                      <span>Regularly <s>${PRO_PLAN.setupRegular}</s></span>
                      <span className="rounded-lg bg-[#ffd54a] px-2.5 py-0.5 font-bold text-[#1b1030]">{PRO_PLAN.setupDiscount}</span>
                    </p>
                  </div>
                </div>
                <p className="mt-6 border-t border-[#e6dcef] pt-5 font-semibold">
                  <span className="text-[40px] font-extrabold leading-none tracking-tight">${PRO_PLAN.monthly}</span> a month once Riley is live
                </p>
                <ul className="mb-7 mt-5 space-y-2.5">
                  {INCLUDED.map((t) => (
                    <li key={t} className="flex items-start gap-3"><Check className="mt-1 h-5 w-5 shrink-0 text-purple-700" aria-hidden="true" />{t}</li>
                  ))}
                </ul>
                <a href="#lead" className="mt-auto flex min-h-14 items-center justify-center gap-2 rounded-lg bg-purple-700 px-6 font-bold text-white hover:bg-purple-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700">
                  Get Riley set up <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </a>
                <p className="mt-4 text-[15px] text-[#5d4f70]">Month to month. Cancel with 30 days’ notice.</p>
              </div>
              <div className="rounded-2xl bg-[#4a1482] p-6 text-white sm:p-9">
                <h3 className="text-balance text-[28px] font-extrabold leading-tight tracking-tight">Five booked jobs in 30 days, or month 2 is free</h3>
                <p className="mt-4 text-[#eadcf8]">If Riley books fewer than five jobs in her first 30 days live, you don’t pay for your second month.</p>
                <p className="mt-6 border-t border-[#8a5cb8] pt-5 text-base font-bold">What it takes to qualify</p>
                <ul className="mt-2.5 list-disc space-y-2.5 pl-5 text-base text-[#eadcf8]">
                  {GUARANTEE_TERMS.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Steps and founder */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
            <div>
              <h2 className={h2}>From first call to live</h2>
              <ol className="mt-7 list-decimal space-y-5 pl-6 marker:font-bold marker:text-purple-700">
                {STEPS.map((s) => (
                  <li key={s.title} className="pl-2">
                    <h3 className="text-xl font-bold leading-snug">{s.title}</h3>
                    <p className="mt-1 text-[#46385a]">{s.desc}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="self-start rounded-2xl bg-[#f1eaf7] p-6 sm:p-9">
              <h2 className="text-[26px] font-extrabold leading-tight tracking-tight">A local person sets it up</h2>
              <p className="mt-4 text-[#46385a]">I’m David Spatz. I run DAS Digital from West Palm Beach, and I’ve been helping businesses with their technology since 1989. When you need something changed, you call me.</p>
              <a href={`tel:${CONTACT.phone}`} className="mt-3 flex min-h-11 items-center gap-2.5 text-2xl font-extrabold text-purple-800 hover:text-purple-950">
                <PhoneCall className="h-6 w-6" aria-hidden="true" /> {CONTACT.phoneDisplay}
              </a>
              <p className="mt-3 text-[#46385a]">Serving Palm Beach, Broward and Miami-Dade, in person or by phone.</p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t border-[#e0d3eb] py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <h2 className={h2}>Before you ask</h2>
            <div className="mt-7 divide-y divide-[#d3c3e2] border-y border-[#d3c3e2]">
              {FAQS.map((f, i) => (
                <details key={f.q} open={i === 0} className="py-2">
                  <summary className="min-h-11 cursor-pointer py-2 text-lg font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-700">{f.q}</summary>
                  <p className="pb-3 text-[#46385a]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Get started */}
        <section id="lead" className="bg-[#4a1482] py-16 text-white sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
            <div>
              <h2 className="text-balance text-[34px] font-extrabold leading-[1.08] tracking-tight sm:text-[46px]">Let’s get your phone covered</h2>
              <p className="mt-5 text-lg text-[#eadcf8]">Tell us about your business and we’ll call to set up Riley. You don’t pay anything on this page.</p>
              <p className="mt-8 font-semibold">Haven’t tried her yet?</p>
              <a href={`tel:${RILEY_PHONE.tel}`} className={`mt-3 inline-flex min-h-[60px] items-center gap-3 rounded-lg bg-[#ffd54a] px-7 text-2xl font-extrabold text-[#1b1030] hover:bg-[#ffe07a] ${onDark}`}>
                <Phone className="h-6 w-6" aria-hidden="true" /> {RILEY_PHONE.display}
              </a>
            </div>
            <div className="text-base text-slate-900">
              <LeadForm
                defaultService="AI Receptionists"
                messageLabel="Tell us a little about your business"
                messagePlaceholder="For example: we’re a plumbing company in Boca and miss calls after 5 pm."
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#2c0a50] text-[15px] text-[#d9c3ee]">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-x-6 gap-y-2 px-4 py-6 sm:px-6">
          <span>© {new Date().getFullYear()} DAS Digital, West Palm Beach, Florida</span>
          <span className="flex flex-wrap gap-x-5">
            <a href={`mailto:${CONTACT.email}`} className={`text-white underline ${onDark}`}>{CONTACT.email}</a>
            <a href="/privacy" className={`text-white underline ${onDark}`}>Privacy</a>
          </span>
        </div>
      </footer>
    </div>
  );
}
