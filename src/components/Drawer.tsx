import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { naira, spaces, venue, type OccasionId, type SeatingLayout } from "../venue.config";
import { lockScroll, telLink, waLink } from "../lib/contact";
import { formatDossierNote, useDrawer } from "../lib/drawer";
import { WhatsAppIcon } from "./WhatsAppIcon";

const eventLabels: Record<OccasionId, string> = {
  wedding: "Wedding",
  corporate: "Corporate gala / conference",
  birthday: "Birthday / private celebration",
  exhibition: "Exhibition / launch",
};

interface Form {
  name: string;
  phone: string;
  email: string;
  type: OccasionId;
  date: string;
  tourTime: string;
  guests: string;
  layout: SeatingLayout | "";
  space: string;
  message: string;
  consent: boolean;
  website: string; // honeypot
}
type Errors = Partial<Record<keyof Form, string>>;

const empty: Form = {
  name: "",
  phone: "",
  email: "",
  type: "wedding",
  date: "",
  tourTime: "11:00",
  guests: "",
  layout: "",
  space: "",
  message: "",
  consent: false,
  website: "",
};

const today = () => new Date().toISOString().slice(0, 10);
const fmtDate = (d: string) =>
  d
    ? new Date(d + "T00:00").toLocaleDateString("en-NG", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

function validate(f: Form, tour: boolean): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Enter your full name.";
  const digits = f.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) e.phone = "Enter a valid phone number.";
  if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) e.email = "Enter a valid email address.";
  if (!f.date) e.date = "Select a date.";
  else if (f.date < today()) e.date = "Select a future date.";
  if (!tour) {
    const g = parseInt(f.guests, 10);
    if (!Number.isFinite(g) || g < 10) e.guests = "Minimum 10 guests.";
    else if (g > 1500) e.guests = "Please contact us directly for over 1,500 guests.";
    if (!f.layout) e.layout = "Select a layout.";
  }
  if (!f.consent) e.consent = "Please confirm we may contact you.";
  return e;
}

// 16px (`text-base`) prevents iOS Safari automatic viewport zoom on input focus
const field =
  "w-full min-h-[46px] appearance-none rounded-none border-0 border-b border-ink/30 bg-transparent px-0 py-3 text-base text-ink placeholder:text-ink/30 focus:border-magenta focus:outline-none focus:ring-0";

export function Drawer() {
  const { state, closeDrawer, setMode, setDossier } = useDrawer();
  const tour = state.mode === "tour";
  const [f, setF] = useState<Form>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "ready" | "failed">("idle");
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!state.open) return;
    const d = state.dossier;
    setF((p) => ({
      ...p,
      type: d?.occasion ?? p.type,
      space: state.space ?? d?.space ?? p.space,
      guests: d?.guests ? String(d.guests) : p.guests,
      layout: d?.layout ?? p.layout,
    }));
    setStatus((s) => (s === "sent" || s === "ready" ? "idle" : s));
    setErrors({});
  }, [state.open, state.nonce, state.space, state.dossier]);

  useEffect(() => {
    if (!state.open) return;
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeDrawer();
    window.addEventListener("keydown", onKey);
    // Only auto-focus input on non-touch desktop so mobile keyboards don't abruptly cover half the drawer
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const t = isFinePointer
      ? setTimeout(() => panelRef.current?.querySelector<HTMLElement>("input,button")?.focus(), 400)
      : undefined;
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
      if (t) clearTimeout(t);
    };
  }, [state.open, closeDrawer]);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setF((p) => ({ ...p, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const summarise = () => {
    const space = spaces.find((s) => s.id === f.space);
    const d = state.dossier;
    const lines: (string | null)[] = [
      tour
        ? `Hello ${venue.name}, I'd like to book a private venue tour.`
        : `Hello ${venue.name}, I'd like to check availability and request a 72-hour date hold.`,
      "",
      `Name: ${f.name.trim()}`,
      `Phone: ${f.phone.trim()}`,
      `Email: ${f.email.trim()}`,
      `Occasion: ${eventLabels[f.type]}`,
      tour ? `Tour date: ${fmtDate(f.date)} at ${f.tourTime}` : `Event date: ${fmtDate(f.date)}`,
      !tour ? `Guests: ${f.guests} (${f.layout})` : f.guests ? `Estimated guests: ${f.guests}` : null,
      d?.packageName ? `Package: ${d.packageName}` : null,
      space
        ? `Space: ${space.name} (from ${naira(space.from)})`
        : d?.spaceName
          ? `Space: ${d.spaceName}`
          : null,
      d?.addons?.length ? `Add-ons: ${d.addons.join(", ")}` : null,
      d?.estimateMin && d?.estimateMax
        ? `Estimate: ${naira(d.estimateMin)} – ${naira(d.estimateMax)} (excl. VAT)`
        : null,
      f.message.trim() ? `\nNotes: ${f.message.trim()}` : null,
    ];
    return lines.filter((l) => l !== null).join("\n");
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (f.website) return;
    const errs = validate(f, tour);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      document.getElementById(`d-${first}`)?.focus();
      return;
    }
    if (venue.formEndpoint) {
      setStatus("sending");
      try {
        const res = await fetch(venue.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            ...f,
            website: undefined,
            kind: state.mode,
            dossier: state.dossier,
            summary: summarise(),
          }),
        });
        setStatus(res.ok ? "sent" : "failed");
      } catch {
        setStatus("failed");
      }
    } else {
      setStatus("ready");
    }
  };

  const dossierSummary = formatDossierNote(state.dossier);
  const message = summarise();
  const done = status === "sent" || status === "ready";

  const instantWa = dossierSummary
    ? `Hello ${venue.name}, I'd like to ${tour ? "book a tour" : "check availability"}:\n\n${dossierSummary}`
    : tour
      ? `Hello ${venue.name}, I'd like to book a private venue tour.`
      : `Hello ${venue.name}, I'd like to check date availability.`;

  return (
    <AnimatePresence>
      {state.open && (
        <div
          className="fixed inset-0 z-50"
          role="dialog"
          aria-modal="true"
          aria-label={tour ? "Book a tour" : "Event inquiry"}
        >
          <motion.div
            className="absolute inset-0 bg-wine-deep/75 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
          />
          <motion.div
            ref={panelRef}
            data-lenis-prevent
            className="absolute bottom-0 right-0 top-0 w-full max-w-[34rem] overflow-y-auto overscroll-contain bg-alabaster text-ink shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.58, ease: [0.76, 0, 0.24, 1] }}
          >
            <div
              className="bg-wine px-5 pb-2.5 text-center text-alabaster md:px-12"
              style={{ paddingTop: "max(0.65rem, env(safe-area-inset-top))" }}
            >
              <p className="micro text-[0.55rem] text-brass">{venue.holdPromise}</p>
            </div>

            <div
              className="px-5 pt-5 sm:px-8 md:px-12 md:pt-8"
              style={{ paddingBottom: "calc(2.75rem + env(safe-area-inset-bottom))" }}
            >
              <div className="flex items-center justify-between">
                <p className="micro text-ink/50">{venue.name}</p>
                <button
                  type="button"
                  onClick={closeDrawer}
                  className="micro flex min-h-[42px] items-center gap-2 pl-3 hover:text-magenta"
                  aria-label="Close panel"
                >
                  Close <span className="text-xl leading-none">×</span>
                </button>
              </div>

              <div role="tablist" aria-label="Form type" className="mt-5 flex gap-8 border-b border-ink/20 md:mt-7">
                {(["tour", "inquiry"] as const).map((m) => (
                  <button
                    key={m}
                    role="tab"
                    type="button"
                    aria-selected={state.mode === m}
                    onClick={() => {
                      setMode(m);
                      setErrors({});
                    }}
                    className={`micro relative min-h-[42px] pb-3 transition-opacity ${
                      state.mode === m ? "opacity-100" : "opacity-40 hover:opacity-75"
                    }`}
                  >
                    {m === "tour" ? "Book a tour" : "Inquire"}
                    {state.mode === m && (
                      <motion.span layoutId="drawer-tab" className="absolute inset-x-0 -bottom-px h-[2px] bg-magenta" />
                    )}
                  </button>
                ))}
              </div>

              <h2 className="serif mt-6 text-[2.35rem] leading-[0.98] md:mt-7 md:text-5xl">
                {tour ? (
                  <>
                    Walk the <span className="script text-[1.2em] text-magenta">rooms</span>
                  </>
                ) : (
                  <>
                    Reserve your <span className="script text-[1.2em] text-magenta">date</span>
                  </>
                )}
              </h2>

              <a
                href={waLink(instantWa)}
                target="_blank"
                rel="noreferrer"
                className="mt-5 flex min-h-[48px] items-center justify-center gap-3 rounded-full bg-[#25D366] px-6 text-ink transition-transform active:scale-98 md:mt-6 md:hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span className="text-xs font-semibold uppercase tracking-[0.18em]">Chat on WhatsApp</span>
              </a>

              {dossierSummary && !done && (
                <div className="mt-5 border-l-2 border-magenta bg-alabaster-warm p-4 md:mt-6">
                  <div className="flex items-center justify-between">
                    <p className="micro text-[0.54rem] text-magenta">Selected brief</p>
                    <button
                      type="button"
                      onClick={() => setDossier(null)}
                      className="micro py-1 text-[0.54rem] text-ink/50 underline hover:text-ink"
                    >
                      Clear
                    </button>
                  </div>
                  <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-relaxed text-ink/80">
                    {dossierSummary}
                  </pre>
                </div>
              )}

              {done ? (
                <div role="status" className="py-8 md:py-10">
                  <p className="micro text-magenta">{status === "sent" ? "Received" : "Ready to send"}</p>
                  <h3 className="serif mt-3 text-4xl leading-tight">Thank you, {f.name.split(" ")[0]}.</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">
                    {status === "sent"
                      ? "We will confirm availability shortly. You may also forward this summary via WhatsApp."
                      : "Send your brief below via WhatsApp or email to confirm availability."}
                  </p>
                  <pre className="mt-6 whitespace-pre-wrap border-l-2 border-magenta bg-sky/25 p-4 font-sans text-[0.8rem] leading-relaxed text-ink/85">
                    {message}
                  </pre>
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={waLink(message)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-xs font-semibold uppercase tracking-[0.16em] text-ink hover:bg-wine hover:text-alabaster"
                    >
                      <WhatsAppIcon className="h-5 w-5" /> Send on WhatsApp
                    </a>
                    <a
                      href={`mailto:${venue.email}?subject=${encodeURIComponent(
                        (tour ? "Tour request" : "Event inquiry") + " · " + fmtDate(f.date),
                      )}&body=${encodeURIComponent(message)}`}
                      className="micro inline-flex min-h-[48px] items-center justify-center rounded-full border border-ink px-6 hover:bg-ink hover:text-alabaster"
                    >
                      Email
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setF(empty);
                      setStatus("idle");
                    }}
                    className="micro mt-8 border-b border-ink/40 pb-1 text-ink/60 hover:text-ink"
                  >
                    New inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate className="mt-7 md:mt-8">
                  <div className="absolute -left-[9999px]" aria-hidden="true">
                    <label>
                      Website
                      <input tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => set("website", e.target.value)} />
                    </label>
                  </div>

                  <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2 sm:gap-y-6">
                    <Field id="name" label="Full name *" error={errors.name}>
                      <input
                        id="d-name"
                        className={field}
                        value={f.name}
                        onChange={(e) => set("name", e.target.value)}
                        autoComplete="name"
                        enterKeyHint="next"
                        placeholder="Adaeze Okafor"
                        aria-invalid={!!errors.name}
                      />
                    </Field>
                    <Field id="phone" label="Phone / WhatsApp *" error={errors.phone}>
                      <input
                        id="d-phone"
                        type="tel"
                        inputMode="tel"
                        className={field}
                        value={f.phone}
                        onChange={(e) => set("phone", e.target.value)}
                        autoComplete="tel"
                        enterKeyHint="next"
                        placeholder="0803 123 4567"
                        aria-invalid={!!errors.phone}
                      />
                    </Field>
                    <Field id="email" label="Email *" error={errors.email} className="sm:col-span-2">
                      <input
                        id="d-email"
                        type="email"
                        inputMode="email"
                        className={field}
                        value={f.email}
                        onChange={(e) => set("email", e.target.value)}
                        autoComplete="email"
                        enterKeyHint="next"
                        placeholder="you@email.com"
                        aria-invalid={!!errors.email}
                      />
                    </Field>
                    <Field id="type" label="Occasion" className="sm:col-span-2">
                      <select
                        id="d-type"
                        className={field}
                        value={f.type}
                        onChange={(e) => set("type", e.target.value as OccasionId)}
                      >
                        {Object.entries(eventLabels).map(([k, l]) => (
                          <option key={k} value={k}>
                            {l}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field id="date" label={tour ? "Tour date *" : "Event date *"} error={errors.date}>
                      <input
                        id="d-date"
                        type="date"
                        min={today()}
                        className={field}
                        value={f.date}
                        onChange={(e) => set("date", e.target.value)}
                        aria-invalid={!!errors.date}
                      />
                    </Field>
                    {tour ? (
                      <Field id="tourTime" label="Time">
                        <select
                          id="d-tourTime"
                          className={field}
                          value={f.tourTime}
                          onChange={(e) => set("tourTime", e.target.value)}
                        >
                          {["10:00", "11:00", "12:00", "14:00", "15:00", "16:00"].map((t) => (
                            <option key={t}>{t}</option>
                          ))}
                        </select>
                      </Field>
                    ) : (
                      <Field id="guests" label="Guests *" error={errors.guests}>
                        <input
                          id="d-guests"
                          type="number"
                          inputMode="numeric"
                          min={10}
                          className={field}
                          value={f.guests}
                          onChange={(e) => set("guests", e.target.value)}
                          placeholder="260"
                          aria-invalid={!!errors.guests}
                        />
                      </Field>
                    )}

                    {!tour && (
                      <fieldset className="sm:col-span-2">
                        <legend className="micro mb-3 text-ink/60">Layout *</legend>
                        <div className="grid grid-cols-3 gap-2">
                          {(["seated", "theatre", "standing"] as const).map((l) => (
                            <label
                              key={l}
                              className={`micro flex min-h-[42px] cursor-pointer items-center justify-center rounded-full border px-2 text-center text-[0.58rem] transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-magenta ${
                                f.layout === l
                                  ? "border-wine bg-wine text-alabaster"
                                  : "border-ink/30 hover:border-ink"
                              }`}
                            >
                              <input
                                id={l === "seated" ? "d-layout" : undefined}
                                type="radio"
                                name="layout"
                                className="sr-only"
                                checked={f.layout === l}
                                onChange={() => set("layout", l)}
                              />
                              {l}
                            </label>
                          ))}
                        </div>
                        {errors.layout && <p className="mt-2 text-sm font-medium text-magenta">{errors.layout}</p>}
                      </fieldset>
                    )}

                    <Field id="space" label="Space" className="sm:col-span-2">
                      <select
                        id="d-space"
                        className={field}
                        value={f.space}
                        onChange={(e) => set("space", e.target.value)}
                      >
                        <option value="">Advise me</option>
                        {spaces.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.name} · up to {s.capacity.standing}
                          </option>
                        ))}
                      </select>
                    </Field>

                    <Field id="message" label="Notes" className="sm:col-span-2">
                      <textarea
                        id="d-message"
                        rows={3}
                        className={`${field} resize-none`}
                        value={f.message}
                        onChange={(e) => set("message", e.target.value)}
                        placeholder="Optional details or questions…"
                      />
                    </Field>
                  </div>

                  <div className="mt-6">
                    <label className="flex min-h-[44px] cursor-pointer items-start gap-3 py-1 text-sm text-ink/72">
                      <input
                        id="d-consent"
                        type="checkbox"
                        className="mt-0.5 h-5 w-5 shrink-0 accent-magenta"
                        checked={f.consent}
                        onChange={(e) => set("consent", e.target.checked)}
                      />
                      I agree that {venue.short} may contact me regarding this request. *
                    </label>
                    {errors.consent && <p className="mt-1 text-sm font-medium text-magenta">{errors.consent}</p>}
                  </div>

                  {status === "failed" && (
                    <p role="alert" className="mt-5 border-l-2 border-magenta bg-magenta/10 p-3 text-sm text-magenta">
                      Unable to send right now. Please retry or message us on WhatsApp.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    style={{ "--silk-fill": "#C81D77", "--silk-ink": "#F6F4EF" } as React.CSSProperties}
                    className="silk-btn micro mt-7 min-h-[50px] w-full rounded-full border border-wine bg-wine px-8 text-alabaster disabled:opacity-60"
                  >
                    {status === "sending" ? "Sending…" : tour ? "Request tour" : "Request 72-hour hold"}
                  </button>
                  <p className="mt-4 text-center text-xs text-ink/50">
                    <a href={telLink} className="inline-block py-1 underline underline-offset-2">
                      {venue.phoneDisplay}
                    </a>
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function Field({
  id,
  label,
  error,
  className = "",
  children,
}: {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={`d-${id}`} className="micro text-ink/60">
        {label}
      </label>
      {children}
      {error && <p className="mt-1 text-sm font-medium text-magenta">{error}</p>}
    </div>
  );
}
