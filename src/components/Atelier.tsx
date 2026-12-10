import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Plus } from "lucide-react";
import {
  addOns,
  collections,
  naira,
  occasions,
  seasonalCalendar,
  spaces,
  venue,
  type AvailabilityStatus,
  type CollectionTier,
  type SeatingLayout,
} from "../venue.config";
import { waLink } from "../lib/contact";
import { formatDossierNote, useDrawer, type EventDossier } from "../lib/drawer";
import { OrnamentRule, PalmMark } from "./ArchitecturalArt";
import { Magnetic } from "./Magnetic";
import { Rise } from "./Reveal";
import { WhatsAppIcon } from "./WhatsAppIcon";

const layouts: { id: SeatingLayout; label: string }[] = [
  { id: "seated", label: "Seated" },
  { id: "theatre", label: "Theatre" },
  { id: "standing", label: "Standing" },
];

const statusMeta: Record<AvailabilityStatus, { dot: string; label: string }> = {
  open: { dot: "bg-emerald-600", label: "Open" },
  limited: { dot: "bg-magenta", label: "Limited" },
  waitlist: { dot: "bg-brass", label: "Waitlist" },
};

function recommendSpace(guests: number, layout: SeatingLayout) {
  const ordered = [...spaces].sort((a, b) => a.capacity[layout] - b.capacity[layout]);
  const fit = ordered.find((s) => s.capacity[layout] >= guests);
  if (fit) {
    const ratio = guests / fit.capacity[layout];
    return {
      id: fit.id,
      name: fit.name,
      cap: fit.capacity[layout],
      base: fit.from,
      ratio: Math.min(1, ratio),
    };
  }
  const estateCap = layout === "seated" ? 580 : layout === "theatre" ? 840 : 1000;
  return {
    id: "ballroom",
    name: "Full Estate",
    cap: Math.max(estateCap, guests),
    base: 7200000,
    ratio: Math.min(1, guests / estateCap),
  };
}

export function Atelier() {
  const { activeOccasion, setActiveOccasion, selectedAddons, toggleAddon, openDrawer, setDossier } = useDrawer();
  const [guests, setGuests] = useState(260);
  const [layout, setLayout] = useState<SeatingLayout>("seated");
  const [month, setMonth] = useState("Oct");
  const [touchedComposer, setTouchedComposer] = useState(false);

  const tiers = collections[activeOccasion];
  const occasionMeta = occasions.find((o) => o.id === activeOccasion)!;
  const match = useMemo(() => recommendSpace(guests, layout), [guests, layout]);

  const { addonsTotal, addonNames } = useMemo(() => {
    const picked = addOns.filter((a) => selectedAddons.includes(a.id));
    const total = picked.reduce((sum, a) => sum + a.baseCost + (a.perGuest ?? 0) * guests, 0);
    return { addonsTotal: total, addonNames: picked.map((a) => a.name) };
  }, [selectedAddons, guests]);

  const estimateMin = match.base + addonsTotal;
  const estimateMax = Math.round((estimateMin * 1.18) / 50000) * 50000;

  const liveDossier: EventDossier = useMemo(
    () => ({
      occasion: activeOccasion,
      guests,
      layout,
      space: match.id,
      spaceName: match.name,
      month,
      addons: addonNames,
      estimateMin,
      estimateMax,
    }),
    [activeOccasion, guests, layout, match.id, match.name, month, addonNames, estimateMin, estimateMax],
  );

  useEffect(() => {
    if (touchedComposer || selectedAddons.length > 0) {
      setDossier(liveDossier);
    }
  }, [touchedComposer, selectedAddons.length, liveDossier, setDossier]);

  const holdCollection = (tier: CollectionTier) => {
    openDrawer("inquiry", {
      occasion: activeOccasion,
      packageName: `${tier.name} · ${occasionMeta.label} (${naira(tier.price)})`,
      month: touchedComposer ? month : undefined,
      addons: addonNames.length ? addonNames : undefined,
    });
  };

  const monthInfo = seasonalCalendar.find((m) => m.month === month);

  return (
    <section id="atelier" data-tone="dark" className="relative bg-alabaster-warm px-5 py-20 sm:px-6 md:px-28 md:py-40">
      <div className="mx-auto max-w-[88rem]">
        <p className="micro mb-8 md:mb-14">07 — Packages</p>

        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <Rise>
            <h2 className="display text-[16.5vw] sm:text-[14vw] md:text-[10.8vw]">
              Clear rates,
              <span className="script ml-2 inline-block text-[0.58em] normal-case text-magenta md:ml-7">
                zero mystery
              </span>
            </h2>
          </Rise>
          <p className="max-w-xs text-sm leading-relaxed text-ink/68">
            Backup power, climate control, security, and a 72-hour date hold included with every booking.
          </p>
        </div>

        {/* Single-line horizontally scrollable occasion tabs on mobile */}
        <div
          role="tablist"
          aria-label="Package category"
          className="no-scrollbar -mx-5 mt-10 flex gap-7 overflow-x-auto border-b border-ink/20 px-5 sm:mx-0 sm:px-0 md:mt-14 md:gap-12"
        >
          {occasions.map((o) => {
            const active = o.id === activeOccasion;
            return (
              <button
                key={o.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveOccasion(o.id)}
                className={`serif relative shrink-0 pb-3.5 text-[1.95rem] transition-opacity sm:text-4xl md:pb-4 md:text-5xl ${
                  active ? "text-wine opacity-100" : "text-ink opacity-35 hover:opacity-75"
                }`}
              >
                {o.label}
                {active && (
                  <motion.span
                    layoutId="atelier-tab-rule"
                    transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
                    className="absolute inset-x-0 -bottom-px h-[2px] bg-magenta"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Hairline editorial triptych (divided cleanly vertically on mobile, horizontally on desktop) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeOccasion}
            role="tabpanel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.34, ease: [0.22, 0.8, 0.2, 1] } }}
            exit={{ opacity: 0, y: -6, transition: { duration: 0.16 } }}
            className="mt-8 grid divide-y divide-ink/20 border border-ink/20 md:mt-12 md:grid-cols-3 md:divide-x md:divide-y-0"
          >
            {tiers.map((tier) => {
              const sig = !!tier.signature;
              const waText = `Hello ${venue.name}, I'd like to check availability for the ${tier.name} ${occasionMeta.label.toLowerCase()} package (${naira(tier.price)}).`;
              return (
                <article
                  key={tier.name}
                  className={`relative flex flex-col justify-between p-6 sm:p-8 md:p-10 ${
                    sig ? "bg-wine text-alabaster" : "bg-alabaster text-ink"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <p className={`micro text-[0.56rem] ${sig ? "text-blush" : "text-magenta"}`}>
                        {sig ? "Signature" : occasionMeta.label}
                      </p>
                      <p className={`micro text-[0.55rem] ${sig ? "text-brass/90" : "text-ink/50"}`}>{tier.hours}</p>
                    </div>
                    <h3 className="serif mt-4 text-[2.25rem] leading-[0.98] sm:text-4xl md:mt-5 md:text-[2.95rem]">
                      {tier.name}
                    </h3>
                    <p className={`editorial italic mt-1.5 text-lg ${sig ? "text-alabaster/75" : "text-ink/62"}`}>
                      {tier.subtitle}
                    </p>

                    <div className={`my-6 border-y py-5 md:my-7 md:py-6 ${sig ? "border-alabaster/20" : "border-ink/15"}`}>
                      <p className="serif tabular-nums text-[2.5rem] leading-none sm:text-[2.85rem] md:text-[3.4rem]">
                        {naira(tier.price)}
                      </p>
                      <p className={`micro mt-2 text-[0.55rem] ${sig ? "text-alabaster/68" : "text-ink/58"}`}>
                        {tier.guests}
                      </p>
                    </div>

                    <ul className="space-y-2.5 text-[0.88rem] leading-relaxed">
                      {tier.includes.map((line) => (
                        <li key={line} className="flex items-start gap-3">
                          <span
                            className={`mt-[0.62em] h-px w-3.5 shrink-0 ${sig ? "bg-blush" : "bg-magenta"}`}
                            aria-hidden="true"
                          />
                          <span className={sig ? "text-alabaster/88" : "text-ink/80"}>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-col gap-2.5 md:mt-9">
                    <button
                      type="button"
                      data-cursor="HOLD"
                      onClick={() => holdCollection(tier)}
                      style={
                        sig
                          ? ({ "--silk-fill": "#C81D77", "--silk-ink": "#F6F4EF" } as React.CSSProperties)
                          : ({ "--silk-fill": "#2A081D", "--silk-ink": "#F6F4EF" } as React.CSSProperties)
                      }
                      className={`silk-btn micro min-h-[46px] w-full rounded-full border text-center text-[0.6rem] ${
                        sig ? "border-alabaster bg-alabaster text-wine" : "border-ink text-ink"
                      }`}
                    >
                      Hold collection
                    </button>
                    <a
                      href={waLink(waText)}
                      target="_blank"
                      rel="noreferrer"
                      className={`micro inline-flex min-h-[40px] items-center justify-center gap-2 text-[0.58rem] transition-opacity hover:opacity-70 ${
                        sig ? "text-blush" : "text-wine"
                      }`}
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5" /> WhatsApp
                    </a>
                  </div>
                </article>
              );
            })}
          </motion.div>
        </AnimatePresence>

        <p className="micro mt-5 text-center text-[0.54rem] leading-relaxed text-ink/50 md:mt-6 md:text-[0.56rem]">
          {venue.depositNote}
        </p>

        <OrnamentRule label="Estimate" className="my-14 text-ink md:my-24" />

        {/* Interactive Evening Composer */}
        <div id="composer" className="grid border border-wine/20 bg-alabaster shadow-2xl shadow-wine/8 lg:grid-cols-12">
          <div className="p-5 sm:p-8 md:p-12 lg:col-span-7">
            <h3 className="serif text-[2.3rem] leading-[1] sm:text-5xl md:text-6xl">
              Compose your <span className="script text-[1.15em] text-magenta">evening</span>
            </h3>

            {/* Guest count slider */}
            <div className="mt-8 md:mt-10">
              <div className="flex items-baseline justify-between">
                <label htmlFor="guest-slider" className="micro text-ink/60">
                  Guests
                </label>
                <p className="serif tabular-nums text-4xl leading-none text-wine sm:text-5xl md:text-6xl">
                  {guests.toLocaleString("en-NG")}
                </p>
              </div>
              <div className="relative mt-3 flex items-center md:mt-4">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 right-0 top-1/2 h-[2px] -translate-y-1/2 overflow-hidden bg-ink/15"
                >
                  <div
                    className="h-full bg-gradient-to-r from-wine to-magenta transition-[width] duration-150"
                    style={{ width: `${((guests - 40) / (1000 - 40)) * 100}%` }}
                  />
                </div>
                <input
                  id="guest-slider"
                  type="range"
                  min={40}
                  max={1000}
                  step={10}
                  value={guests}
                  onChange={(e) => {
                    setGuests(Number(e.target.value));
                    setTouchedComposer(true);
                  }}
                  className="monograph-slider relative z-10"
                  aria-valuetext={`${guests} guests`}
                />
              </div>
              <div className="micro flex justify-between text-[0.54rem] text-ink/45">
                <span>40</span>
                <span>400</span>
                <span>1,000</span>
              </div>
            </div>

            {/* Seating layout */}
            <fieldset className="mt-7 md:mt-8">
              <legend className="micro mb-3 text-ink/60">Layout</legend>
              <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:gap-2.5">
                {layouts.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    role="radio"
                    aria-checked={layout === l.id}
                    onClick={() => {
                      setLayout(l.id);
                      setTouchedComposer(true);
                    }}
                    className={`micro min-h-[42px] rounded-full border px-3 text-[0.58rem] transition-colors sm:px-5 sm:text-[0.6rem] ${
                      layout === l.id
                        ? "border-wine bg-wine text-alabaster"
                        : "border-ink/25 text-ink/75 hover:border-ink"
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </fieldset>

            {/* Add-ons */}
            <div className="mt-7 md:mt-8">
              <p className="micro mb-3 text-ink/60">Add-ons</p>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {addOns.map((a) => {
                  const active = selectedAddons.includes(a.id);
                  return (
                    <button
                      key={a.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        toggleAddon(a.id);
                        setTouchedComposer(true);
                      }}
                      className={`flex min-h-[54px] items-center justify-between gap-3 border px-4 py-3 text-left transition-colors ${
                        active
                          ? "border-wine bg-wine text-alabaster"
                          : "border-ink/18 bg-alabaster-warm/50 text-ink hover:border-wine/50"
                      }`}
                    >
                      <span>
                        <span className="block text-sm font-medium leading-tight">{a.name}</span>
                        <span className={`micro mt-0.5 block text-[0.54rem] ${active ? "text-blush" : "text-ink/50"}`}>
                          {a.perGuest ? naira(a.perGuest * guests) : a.priceLabel}
                        </span>
                      </span>
                      {active ? (
                        <Check className="h-4 w-4 shrink-0 text-blush" />
                      ) : (
                        <Plus className="h-4 w-4 shrink-0 opacity-50" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Preferred month */}
            <div className="mt-7 border-t border-ink/15 pt-6 md:mt-8 md:pt-7">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <p className="micro text-ink/60">Month</p>
                <p className="flex items-center gap-3.5 text-[0.65rem] text-ink/55">
                  {(["open", "limited", "waitlist"] as const).map((s) => (
                    <span key={s} className="inline-flex items-center gap-1.5">
                      <span className={`h-1.5 w-1.5 rounded-full ${statusMeta[s].dot}`} />
                      {statusMeta[s].label}
                    </span>
                  ))}
                </p>
              </div>
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
                {seasonalCalendar.map((m) => {
                  const active = month === m.month;
                  return (
                    <button
                      key={m.month}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setMonth(m.month);
                        setTouchedComposer(true);
                      }}
                      className={`flex min-h-[46px] flex-col items-center justify-center border py-2 transition-colors ${
                        active
                          ? "border-wine bg-wine text-alabaster"
                          : "border-ink/18 bg-white/60 text-ink hover:border-wine"
                      }`}
                    >
                      <span className="micro text-[0.58rem] tracking-[0.16em]">{m.month}</span>
                      <span className={`mt-1.5 h-1.5 w-1.5 rounded-full ${statusMeta[m.status].dot}`} />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right side: Live Burgundy Dossier */}
          <div className="relative flex flex-col justify-between bg-wine p-6 text-alabaster sm:p-8 md:p-12 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between border-b border-alabaster/20 pb-4 md:pb-5">
                <p className="micro text-[0.58rem] text-brass">Your brief</p>
                <PalmMark className="h-6 w-6 text-brass/80" />
              </div>

              <div className="my-7 flex flex-col items-center md:my-8">
                <svg viewBox="0 0 240 128" className="w-48 overflow-visible sm:w-56" aria-hidden="true">
                  <path
                    d="M20 116 A100 100 0 0 1 220 116"
                    fill="none"
                    stroke="rgba(246,244,239,0.18)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <motion.path
                    d="M20 116 A100 100 0 0 1 220 116"
                    fill="none"
                    stroke="#F6B8D8"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    initial={false}
                    animate={{ pathLength: Math.max(0.08, match.ratio) }}
                    transition={{ duration: 0.6, ease: [0.22, 0.8, 0.2, 1] }}
                  />
                  <text
                    x="120"
                    y="88"
                    textAnchor="middle"
                    fill="#D6B47C"
                    fontSize="9.5"
                    letterSpacing="2.6"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    {Math.round(match.ratio * 100)}% CAPACITY
                  </text>
                  <text
                    x="120"
                    y="114"
                    textAnchor="middle"
                    fill="#F6F4EF"
                    fontSize="13"
                    style={{ fontFamily: "var(--font-editorial)", fontStyle: "italic" }}
                  >
                    {guests} of {match.cap} {layout}
                  </text>
                </svg>
                <p className="micro mt-2 text-[0.56rem] text-blush">Matched space</p>
                <h4 className="serif mt-1 text-center text-4xl leading-none md:text-5xl">{match.name}</h4>
              </div>

              <dl className="divide-y divide-alabaster/15 border-y border-alabaster/20 text-sm">
                <div className="flex justify-between py-3">
                  <dt className="text-alabaster/60">Occasion</dt>
                  <dd className="font-medium">{occasionMeta.label}</dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-alabaster/60">Month</dt>
                  <dd className="font-medium">
                    {month} · <span className="text-blush">{monthInfo?.note}</span>
                  </dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-alabaster/60">Add-ons</dt>
                  <dd className="font-medium">{addonNames.length ? `${addonNames.length} selected` : "None"}</dd>
                </div>
              </dl>

              <div className="mt-6 md:mt-7">
                <p className="micro text-[0.56rem] text-brass">Estimated range</p>
                <p className="serif mt-1 tabular-nums text-[2rem] leading-tight sm:text-3xl md:text-[2.4rem]">
                  {naira(estimateMin)} <span className="text-alabaster/45">–</span> {naira(estimateMax)}
                </p>
                <p className="micro mt-2 text-[0.52rem] text-alabaster/50">Excl. 7.5% VAT · {venue.holdPromise}</p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 md:mt-9">
              <Magnetic className="w-full">
                <button
                  type="button"
                  data-cursor="HOLD"
                  onClick={() => openDrawer("inquiry", liveDossier)}
                  style={{ "--silk-fill": "#C81D77", "--silk-ink": "#F6F4EF" } as React.CSSProperties}
                  className="silk-btn micro min-h-[48px] w-full rounded-full border border-alabaster bg-alabaster text-center text-wine"
                >
                  Request 72-hour hold
                </button>
              </Magnetic>
              <a
                href={waLink(
                  `Hello ${venue.name}, I'd like to check availability for this brief:\n\n${formatDossierNote(liveDossier)}`,
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 text-xs font-semibold uppercase tracking-[0.18em] text-ink transition-colors hover:bg-alabaster"
              >
                <WhatsAppIcon className="h-4 w-4" /> Send on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
