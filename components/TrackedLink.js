"use client";

import { track } from "@vercel/analytics";

// A normal link that also sends one click event to Vercel Analytics.
// Events only show up after the site is hosted on Vercel.
export default function TrackedLink({ href, event, label, children, ...rest }) {
  return (
    <a href={href} onClick={() => track(event, label ? { label } : undefined)} {...rest}>
      {children}
    </a>
  );
}
