"use client";

import { Printer } from "lucide-react";

export function ResumePrintButton() {
  return (
    <button className="button button-outline" type="button" onClick={() => window.print()}>
      <Printer aria-hidden="true" size={17} /> Print / Save as PDF
    </button>
  );
}
