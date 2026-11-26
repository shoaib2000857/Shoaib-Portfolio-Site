import type { ReactNode } from "react";
import { RevealOnScroll } from "./components/RevealOnScroll";

export default function Template({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <RevealOnScroll />
    </>
  );
}
