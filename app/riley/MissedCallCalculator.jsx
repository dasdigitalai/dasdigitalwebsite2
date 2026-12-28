"use client";

import { useState } from "react";

const WEEKS_PER_MONTH = 4.33;
const usd = (n) => "$" + Math.round(n).toLocaleString("en-US");

// Estimates what missed calls cost, using only the visitor's own numbers.
export default function MissedCallCalculator() {
  const [calls, setCalls] = useState(6);
  const [job, setJob] = useState(350);
  const [rate, setRate] = useState(30);
  const lost = calls * WEEKS_PER_MONTH * (rate / 100) * job;

  return (
    <section className="bg-[#ffd54a] py-16 sm:py-[72px]">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12">
        <div>
          <h2 className="text-balance text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-[42px]">What are missed calls costing you?</h2>
          <p className="mt-4 max-w-lg text-[17px]">Move the sliders to match your week. The answer is based only on your numbers.</p>
          <div className="mt-6" aria-live="polite">
            <p className="text-6xl font-extrabold leading-none tracking-tighter tabular-nums sm:text-[88px]">{usd(lost)}</p>
            <p className="mt-2 font-semibold">a month in jobs you could have won</p>
          </div>
        </div>
        <div className="space-y-4 rounded-2xl bg-white p-6 sm:p-8">
          <Slider id="calls" label="Calls you miss in a week" shown={calls} value={calls} onChange={setCalls} min={1} max={40} step={1} />
          <Slider id="job" label="What an average job pays" shown={usd(job)} value={job} onChange={setJob} min={50} max={3000} step={50} />
          <Slider id="rate" label="Share of those calls you’d win" shown={`${rate}%`} value={rate} onChange={setRate} min={5} max={90} step={5} />
          <p className="text-sm text-slate-600">Weekly calls × 4.33 weeks × share you’d win × average job. An estimate, not a promise.</p>
        </div>
      </div>
    </section>
  );
}

function Slider({ id, label, shown, value, onChange, min, max, step }) {
  return (
    <div>
      <div className="flex justify-between gap-4 font-semibold">
        <label htmlFor={id}>{label}</label>
        <span className="tabular-nums" aria-hidden="true">{shown}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={String(shown)}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-11 w-full accent-purple-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-700"
      />
    </div>
  );
}
