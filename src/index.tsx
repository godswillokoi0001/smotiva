import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "framer-motion";
import { RouterProvider } from "./lib/router";
import { Analytics } from "./components/site/Analytics";
import { Router } from "./pages/Router";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <RouterProvider>
        <Analytics />
        <Router />
      </RouterProvider>
    </MotionConfig>
  </StrictMode>,
);
