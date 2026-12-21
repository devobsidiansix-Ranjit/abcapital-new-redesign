"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export const zones = ["Free zone", "Mainland", "Offshore"];
const activities = ["Consultancy", "Trading", "E-commerce"];

export function Money({ value }: { value: number }) {
  const el = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = el.current!;
    const number = { v: Number(node.innerText.replaceAll(",", "")) };
    const tween = gsap.to(number, {
      v: value,
      duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 0.55,
      onUpdate() {
        node.innerText = Math.round(number.v).toLocaleString("en-US");
      },
    });
    return () => {
      tween.kill();
    };
  }, [value]);
  return <span ref={el}>0</span>;
}

export default function Builder() {
  const [savedQuote, save] = useState("");
  const [zone, z] = useState(0);
  const [visas, v] = useState(0);
  const [activity, a] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem("ab-quote");
    if (saved) {
      save(saved);
      const [i, j, k] = saved.split(",").map(Number);
      if (zones[i] && activities[k] && j >= 0 && j <= 6) {
        z(i);
        v(j);
        a(k);
      }
    }
  }, []);

  const count = zone === 2 ? 0 : visas;
  const govt = [4200, 12000, 7800][zone] + activity * 550 + count * 3000;
  const fee = [799, 1800, 1200][zone] + activity * 150 + count * 300;
  const extras = count * 700;
  const total = govt + fee + extras;
  const message = `Please confirm my estimate for ${zones[zone]}, ${activities[activity]}, ${count} visas. Sample total AED ${total}.`;

  return (
    <section
      className="reveal-section px-[6vw] py-20 md:py-28 grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-16"
      id="cost"
    >
      <div>
        <div className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-teal mb-4">
          <span className="w-7 h-[2px] bg-teal inline-block" />
          Cost calculator
        </div>
        <h2 className="text-[clamp(2.5rem,4.6vw,4.8rem)] font-semibold leading-[0.98] text-ink mb-8">
          What will it cost?
        </h2>

        <div className="mb-7">
          <b className="block text-sm font-bold text-ink mb-3">Company type</b>
          <div className="flex flex-wrap gap-2.5">
            {zones.map((name, i) => (
              <button
                key={name}
                aria-pressed={zone === i}
                onClick={() => z(i)}
                className={`rounded-full px-5 py-3 text-sm font-semibold border transition-all cursor-pointer ${
                  zone === i
                    ? "bg-ink text-white border-ink shadow-md"
                    : "bg-white text-ink border-teal/30 hover:border-teal"
                }`}
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        <label className="block font-bold text-sm text-ink mb-7">
          <div className="flex items-center justify-between mb-3">
            <span>Residence visas</span>
            <strong className="text-lg font-extrabold text-teal tabular-nums">
              {count}
            </strong>
          </div>
          <input
            type="range"
            min="0"
            max="6"
            disabled={zone === 2}
            value={count}
            onChange={(e) => v(+e.target.value)}
            className="w-full accent-teal cursor-pointer disabled:opacity-40"
          />
        </label>

        <label className="block font-bold text-sm text-ink">
          <span className="block mb-3">Business activity</span>
          <select
            value={activity}
            onChange={(e) => a(+e.target.value)}
            className="w-full rounded-xl border border-teal/30 bg-white px-4 py-3.5 text-base font-medium text-ink focus:outline-none focus:border-teal cursor-pointer"
          >
            {activities.map((name, i) => (
              <option value={i} key={name}>
                {name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <aside className="rounded-3xl p-8 md:p-12 bg-gradient-to-br from-[#005a5b] to-[#022e31] text-white shadow-2xl">
        <div className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#76dcca] mb-3">
          <span className="w-6 h-[2px] bg-[#76dcca] inline-block" />
          Illustrative estimate
        </div>
        <h2
          aria-live="polite"
          className="text-[clamp(2.4rem,4.2vw,4.6rem)] font-bold text-gold tabular-nums leading-none mb-8"
        >
          AED <Money value={total} />
        </h2>

        <div className="space-y-5 mb-7">
          {["Government fees", "AB Capital fees", "Extras · medical & ID"].map(
            (name, i) => {
              const amount = [govt, fee, extras][i];
              return (
                <div key={name} className="text-sm">
                  <div className="flex items-center justify-between font-medium text-white/90 mb-2">
                    <span>{name}</span>
                    <strong className="tabular-nums font-bold">
                      AED <Money value={amount} />
                    </strong>
                  </div>
                  <div className="h-2 w-full rounded-full bg-white/15 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#76dcca] transition-all duration-500"
                      style={{ width: `${(amount / total) * 100}%` }}
                    />
                  </div>
                </div>
              );
            }
          )}
        </div>

        <small className="block text-xs leading-relaxed text-[#cae2df] mb-7">
          Sample rates only. An advisor will confirm the actual fees and any
          additional approvals.
        </small>

        <div className="flex flex-wrap items-center gap-4">
          <a
            className="inline-flex items-center gap-3 rounded-full bg-gold text-ink px-6 py-3.5 text-sm font-bold hover:-translate-y-0.5 transition-all shadow-md"
            href={
              "https://wa.me/971585619500?text=" + encodeURIComponent(message)
            }
            onClick={() =>
              localStorage.setItem("ab-quote", [zone, count, activity].join(","))
            }
          >
            Request full quote <span aria-hidden="true">↗</span>
          </a>
          <button
            className="text-sm font-semibold text-white/85 hover:text-[#76dcca] transition-colors cursor-pointer px-3 py-2"
            onClick={() => {
              const quote = [zone, count, activity].join(",");
              localStorage.setItem("ab-quote", quote);
              save(quote);
            }}
          >
            {savedQuote === [zone, count, activity].join(",")
              ? "Saved ✓"
              : "Save estimate"}
          </button>
        </div>
      </aside>
    </section>
  );
}
