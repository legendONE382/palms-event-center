import { useEffect } from "react";
import { DrawerProvider } from "./lib/drawer";
import { initLenis } from "./lib/contact";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { Curtain } from "./components/Curtain";
import { Cursor } from "./components/Cursor";
import { LeftChrome, RightChrome } from "./components/Chrome";
import { Hero } from "./components/Hero";
import { Intro } from "./components/Intro";
import { Concept } from "./components/Concept";
import { LivingHours } from "./components/LivingHours";
import { Journey } from "./components/Journey";
import { Spaces } from "./components/Spaces";
import { Atelier } from "./components/Atelier";
import { Voices } from "./components/Voices";
import { Atmosphere } from "./components/Atmosphere";
import { Footer } from "./components/Footer";
import { Drawer } from "./components/Drawer";
import { CookieNotice, WhatsAppButton } from "./components/Extras";

export default function App() {
  useEffect(() => initLenis(), []);

  return (
    <ErrorBoundary>
      <DrawerProvider>
        <div className="paper-grain" aria-hidden="true" />
        <Curtain />
        <Cursor />
        <LeftChrome />
        <RightChrome />
        <main>
          <Hero />
          <Intro />
          <Concept />
          <LivingHours />
          <Journey />
          <Spaces />
          <Atelier />
          <Voices />
          <Atmosphere />
        </main>
        <Footer />
        <WhatsAppButton />
        <CookieNotice />
        <Drawer />
      </DrawerProvider>
    </ErrorBoundary>
  );
}
