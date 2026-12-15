import "react";

// Allow CSS custom properties (e.g. "--i": 2) in inline style objects; used for animation staggering.
declare module "react" {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined;
  }
}
