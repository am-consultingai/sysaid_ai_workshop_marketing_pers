import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { Presentation } from "./presentation/slides";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Presentation />
  </StrictMode>,
);
