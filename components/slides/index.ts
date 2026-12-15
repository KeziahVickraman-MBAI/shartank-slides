import type { ComponentType } from "react";
import Slide01 from "./Slide01";
import Slide02 from "./Slide02";
import Slide03 from "./Slide03";
import Slide04 from "./Slide04";
import Slide05 from "./Slide05";
import Slide06 from "./Slide06";
import Slide07 from "./Slide07";
import Slide08 from "./Slide08";
import Slide09 from "./Slide09";
import Slide10 from "./Slide10";
import Slide11 from "./Slide11";
import Slide12 from "./Slide12";
import Slide13 from "./Slide13";
import Slide14 from "./Slide14";
import Slide15 from "./Slide15";

export type SlideDef = { Component: ComponentType; title: string };

/** Deck order. Must match reference/deck.html exactly (15 slides). */
export const slides: SlideDef[] = [
  { Component: Slide01, title: "Synthetic Shark Tank" },
  { Component: Slide02, title: "Contents" },
  { Component: Slide03, title: "How we got here" },
  { Component: Slide04, title: "Inside each diamond" },
  { Component: Slide05, title: "Meet our seller" },
  { Component: Slide06, title: "The process" },
  { Component: Slide07, title: "Under the hood" },
  { Component: Slide08, title: "Demo" },
  { Component: Slide09, title: "Conclusion" },
  { Component: Slide10, title: "Thank you" },
  { Component: Slide11, title: "Appendix A1: frame and play" },
  { Component: Slide12, title: "Appendix A2: the idea engine" },
  { Component: Slide13, title: "Appendix A3: judge and build" },
  { Component: Slide14, title: "Appendix A4: the full comparison" },
  { Component: Slide15, title: "Appendix A5: references" },
];
