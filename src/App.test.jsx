import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import App from "./App";
import { Provider } from "react-redux";
import { store } from "./store";

describe("App", () => {
  it("renders without crashing", () => {
    const { container } = render(
      <Provider store={store}>
        <App />
      </Provider>
    );

    expect(container).not.toBeEmptyDOMElement();
  });
});
