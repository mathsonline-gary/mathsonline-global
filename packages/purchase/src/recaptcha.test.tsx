import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Recaptcha } from "./recaptcha";

const SCRIPT = 'script[src="https://www.google.com/recaptcha/enterprise.js"]';

describe("Recaptcha", () => {
  it("marks up the widget with the brand's site key for Google to find", () => {
    const { container } = render(<Recaptcha siteKey="site-key" />);

    // The class is the whole contract: it is what `enterprise.js` scans for.
    const widget = container.querySelector(".g-recaptcha");
    expect(widget).toHaveAttribute("data-sitekey", "site-key");
  });

  it("loads Google's script once, in the head, however many widgets render", () => {
    render(
      <>
        <Recaptcha siteKey="site-key" />
        <Recaptcha siteKey="site-key" />
      </>,
    );

    expect(document.head.querySelectorAll(SCRIPT)).toHaveLength(1);
  });

  it("renders nothing for a brand with no site key configured", () => {
    const { container } = render(<Recaptcha siteKey={null} />);

    expect(container).toBeEmptyDOMElement();
  });
});
