import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import App from "./App";
import { store, persistor } from "./store";
import "./index.css";
import reportWebVitals from "./reportWebVitals";

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("Root element not found");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <Provider store={store}>
    <PersistGate  loading={null} persistor={persistor}>
      <App />
    </PersistGate>
  </Provider>
);

function sendToGoogleAnalytics(metric) {
  // Hook for future analytics integration
  return metric;
}

reportWebVitals(sendToGoogleAnalytics);

