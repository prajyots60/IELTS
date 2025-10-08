import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
import "./App.css"; // ensure App.css is loaded for legacy/template styles
import App from "./App";


createRoot(document.getElementById("root")!).render(
<StrictMode>
<App />
</StrictMode>
);