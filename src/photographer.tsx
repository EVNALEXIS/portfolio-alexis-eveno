import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PhotographerWebsite } from "@/components/PhotographerWebsite";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Header />
    <main>
      <PhotographerWebsite />
    </main>
    <Footer />
  </StrictMode>,
);
