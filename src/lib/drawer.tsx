import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { naira, venue, type OccasionId, type SeatingLayout } from "../venue.config";

export type DrawerMode = "tour" | "inquiry";

export interface EventDossier {
  occasion?: OccasionId;
  guests?: number;
  layout?: SeatingLayout;
  space?: string;
  spaceName?: string;
  packageName?: string;
  month?: string;
  addons?: string[];
  estimateMin?: number;
  estimateMax?: number;
}

export interface DrawerState {
  open: boolean;
  mode: DrawerMode;
  space?: string;
  dossier: EventDossier | null;
  nonce: number;
}

interface Ctx {
  state: DrawerState;
  activeOccasion: OccasionId;
  setActiveOccasion: (o: OccasionId) => void;
  selectedAddons: string[];
  toggleAddon: (id: string) => void;
  openDrawer: (mode: DrawerMode, opts?: string | EventDossier) => void;
  closeDrawer: () => void;
  setMode: (m: DrawerMode) => void;
  setDossier: (d: EventDossier | null) => void;
  contextualWaText: string;
}

const DrawerContext = createContext<Ctx | null>(null);

export function formatDossierNote(d: EventDossier | null): string {
  if (!d) return "";
  const parts: string[] = [];
  if (d.packageName) parts.push(`Package: ${d.packageName}`);
  if (d.spaceName) parts.push(`Space: ${d.spaceName}`);
  if (d.guests) parts.push(`Guests: ${d.guests}${d.layout ? ` (${d.layout})` : ""}`);
  if (d.month) parts.push(`Month: ${d.month}`);
  if (d.addons?.length) parts.push(`Add-ons: ${d.addons.join(", ")}`);
  if (d.estimateMin && d.estimateMax) {
    parts.push(`Estimate: ${naira(d.estimateMin)} – ${naira(d.estimateMax)} (excl. VAT)`);
  }
  return parts.join("\n");
}

export function DrawerProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DrawerState>({
    open: false,
    mode: "tour",
    dossier: null,
    nonce: 0,
  });
  const [activeOccasion, setActiveOccasion] = useState<OccasionId>("wedding");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const toggleAddon = useCallback((id: string) => {
    setSelectedAddons((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  const openDrawer = useCallback((mode: DrawerMode, opts?: string | EventDossier) => {
    setState((s) => {
      if (typeof opts === "string") {
        return { ...s, open: true, mode, space: opts, nonce: s.nonce + 1 };
      }
      if (opts) {
        return {
          open: true,
          mode,
          space: opts.space ?? s.space,
          dossier: { ...s.dossier, ...opts },
          nonce: s.nonce + 1,
        };
      }
      return { ...s, open: true, mode, nonce: s.nonce + 1 };
    });
  }, []);

  const closeDrawer = useCallback(() => setState((s) => ({ ...s, open: false })), []);
  const setMode = useCallback((mode: DrawerMode) => setState((s) => ({ ...s, mode })), []);
  const setDossier = useCallback((dossier: EventDossier | null) => setState((s) => ({ ...s, dossier })), []);

  const contextualWaText = useMemo(() => {
    const note = formatDossierNote(state.dossier);
    if (!note) {
      return `Hello ${venue.name}, I'd like to check date availability and request a 72-hour hold.`;
    }
    return `Hello ${venue.name}, I'd like to check availability for this brief:\n\n${note}`;
  }, [state.dossier]);

  const value = useMemo(
    () => ({
      state,
      activeOccasion,
      setActiveOccasion,
      selectedAddons,
      toggleAddon,
      openDrawer,
      closeDrawer,
      setMode,
      setDossier,
      contextualWaText,
    }),
    [state, activeOccasion, selectedAddons, toggleAddon, openDrawer, closeDrawer, setMode, setDossier, contextualWaText],
  );

  return <DrawerContext.Provider value={value}>{children}</DrawerContext.Provider>;
}

export function useDrawer() {
  const c = useContext(DrawerContext);
  if (!c) throw new Error("useDrawer must be used inside DrawerProvider");
  return c;
}
