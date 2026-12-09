"use client";

import { useEffect, useRef } from "react";

/**
 * Newsletter sign-up, run by PHP's Constant Contact account.
 *
 * The form itself is the Constant Contact inline form
 * "New Website - Home Page Sign-up", which adds people to the
 * "Website Sign-up" list. Its wording, list and thank-you message are
 * edited in Constant Contact (Sign-up forms), not here.
 * Styling to match the site lives under `.ctct-signup` in app/globals.css.
 */
const CTCT_ACCOUNT_ID = "fce44bf8686cd82a612d9b2b20d0ce62";
const CTCT_FORM_ID = "dfcad033-4d32-45e7-9d4c-90ff3b306cf7";
const CTCT_SCRIPT_SRC =
  "https://static.ctctcdn.com/js/signup-form-widget/current/signup-form-widget.min.js";

declare global {
  interface Window {
    _ctct_m?: string;
    SignUpFormWidget?: {
      main?: () => void;
      Api?: { destroyAll?: () => void };
    };
  }
}

export default function NewsletterSignup() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Constant Contact's field has no placeholder; keep the one the site had.
    const container = containerRef.current;
    if (!container) return;
    const addPlaceholder = () => {
      const input = container.querySelector<HTMLInputElement>("input.ctct-form-element");
      if (input && !input.placeholder) input.placeholder = "Email address";
    };
    const observer = new MutationObserver(addPlaceholder);
    observer.observe(container, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    window._ctct_m = CTCT_ACCOUNT_ID;

    // The widget fills the `.ctct-inline-form` it finds when it first runs.
    // When visitors come back to the homepage without a full page load, ask the
    // already-loaded widget to draw the form again.
    const widget = window.SignUpFormWidget;
    if (widget?.main) {
      try {
        widget.Api?.destroyAll?.();
        widget.main();
        return;
      } catch {
        // Load the script again below.
        document.getElementById("signupScript")?.remove();
      }
    } else if (document.getElementById("signupScript")) {
      // Already loading (React can run this twice while developing): it will
      // draw the form when it finishes.
      return;
    }

    const script = document.createElement("script");
    script.id = "signupScript";
    script.src = CTCT_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);
  }, []);

  return (
    <div ref={containerRef} className="ctct-signup mt-8">
      <div className="ctct-inline-form" data-form-id={CTCT_FORM_ID} />
    </div>
  );
}
