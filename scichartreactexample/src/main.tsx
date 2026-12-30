import { SciChartSurface } from "scichart";

SciChartSurface.UseCommunityLicense();
SciChartSurface.loadWasmFromCDN();

import { createRoot } from "react-dom/client";
import App from "./App";

createRoot(document.getElementById("root")!).render(<App />);
