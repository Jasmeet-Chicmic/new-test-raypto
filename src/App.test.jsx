import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import App from "./App";
import { AppProvider } from "./AppContext";

describe("App", () => {
  it("renders without crashing", () => {
    const { container } = render(
      <AppProvider>
        <App />
      </AppProvider>
    );

    expect(container).not.toBeEmptyDOMElement();
  });
});
