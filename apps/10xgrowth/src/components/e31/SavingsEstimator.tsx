'use client';

import { useState } from "react";
import { ArrowDown } from "lucide-react";

const CASE_STUDY_REDUCTION = 0.824;

type Currency = "INR" | "USD";

const currencyConfig: Record<Currency, { symbol: string; placeholder: string; locale: string }> = {
    INR: { symbol: "₹", placeholder: "25,00,000", locale: "en-IN" },
    USD: { symbol: "$", placeholder: "45,000", locale: "en-US" },
};

function format(value: number, currency: Currency) {
    const { symbol, locale } = currencyConfig[currency];
    return `${symbol}${Math.round(value).toLocaleString(locale)}`;
}

export function SavingsEstimator({ onShare }: { onShare: (summary: string) => void }) {
    const [currency, setCurrency] = useState<Currency>("INR");
    const [raw, setRaw] = useState("");

    const monthly = Number(raw.replace(/[^0-9.]/g, "")) || 0;
    const after = monthly * (1 - CASE_STUDY_REDUCTION);
    const yearlySaving = (monthly - after) * 12;
    const hasValue = monthly > 0;

    return (
        <div className="relative rounded-[28px] border border-[var(--e31-line)] bg-white/70 p-6 shadow-[0_30px_80px_-50px_rgba(15,27,45,0.45)] backdrop-blur md:p-8">
            <p className="e31-mono mb-2 text-[11px] uppercase tracking-[0.28em] text-[var(--e31-brass)]">
                A gentle back-of-envelope
            </p>
            <h3 className="e31-display mb-6 text-2xl text-[var(--e31-ink)] md:text-[28px]">
                What would 82.4% look like for you?
            </h3>

            <label htmlFor="e31-spend" className="mb-2 block text-sm text-[var(--e31-ink-soft)]">
                Your current monthly spend on cloud AI (APIs, tokens, GPU hours)
            </label>
            <div className="flex overflow-hidden rounded-2xl border border-[var(--e31-line)] bg-white focus-within:border-[var(--e31-brass)]">
                <div className="flex border-r border-[var(--e31-line)]" role="group" aria-label="Currency">
                    {(Object.keys(currencyConfig) as Currency[]).map((c) => (
                        <button
                            key={c}
                            type="button"
                            onClick={() => setCurrency(c)}
                            aria-pressed={currency === c}
                            className={`e31-mono px-3 text-sm transition-colors ${currency === c
                                ? "bg-[var(--e31-ink)] text-[var(--e31-paper)]"
                                : "text-[var(--e31-ink-soft)] hover:bg-[var(--e31-paper)]"
                                }`}
                        >
                            {currencyConfig[c].symbol}
                        </button>
                    ))}
                </div>
                <input
                    id="e31-spend"
                    inputMode="decimal"
                    value={raw}
                    onChange={(e) => setRaw(e.target.value)}
                    placeholder={currencyConfig[currency].placeholder}
                    className="e31-mono min-w-0 flex-1 bg-transparent px-4 py-4 text-lg text-[var(--e31-ink)] outline-none placeholder:text-[var(--e31-ink-faint)]"
                />
            </div>

            <div className="mt-6 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3">
                <div className="rounded-2xl bg-[var(--e31-paper)] p-4">
                    <p className="text-xs text-[var(--e31-ink-soft)]">Today, per month</p>
                    <p className="e31-mono mt-1 truncate text-lg text-[var(--e31-ink)]">{hasValue ? format(monthly, currency) : "—"}</p>
                </div>
                <ArrowDown className="h-4 w-4 -rotate-90 text-[var(--e31-brass)]" />
                <div className="rounded-2xl bg-[var(--e31-ink)] p-4">
                    <p className="text-xs text-[#f6f1e8]/70">With an appliance*</p>
                    <p className="e31-mono mt-1 truncate text-lg text-[var(--e31-paper)]">{hasValue ? format(after, currency) : "—"}</p>
                </div>
            </div>

            <div className="mt-4 rounded-2xl border border-dashed border-[#b08d57]/50 p-4 text-center">
                <p className="text-sm text-[var(--e31-ink-soft)]">Potential saving in a year</p>
                <p className="e31-display mt-1 text-3xl text-[var(--e31-brass-deep)] md:text-4xl">
                    {hasValue ? format(yearlySaving, currency) : "—"}
                </p>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[var(--e31-ink-faint)]">
                *Applies the 82.4% reduction from the case study above. It&apos;s a starting point for a
                conversation, not a quote. Your real number depends on your workloads and models.
            </p>

            {hasValue && (
                <button
                    type="button"
                    onClick={() =>
                        onShare(
                            `Current cloud AI spend: about ${format(monthly, currency)} per month. Curious whether an appliance would make sense for us.`
                        )
                    }
                    className="mt-5 w-full rounded-full border border-[var(--e31-ink)] px-5 py-3 text-sm font-medium text-[var(--e31-ink)] transition-colors hover:bg-[var(--e31-ink)] hover:text-[var(--e31-paper)]"
                >
                    Ask Karan for a proper estimate
                </button>
            )}
        </div>
    );
}
