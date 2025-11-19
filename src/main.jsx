import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { AppProvider } from "./AppContext";
import "./index.css";
import reportWebVitals from "./reportWebVitals";

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("Root element not found");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <AppProvider>
    <App />
  </AppProvider>
);

function sendToGoogleAnalytics(metric) {
  // Hook for future analytics integration
  return metric;
}

reportWebVitals(sendToGoogleAnalytics);

