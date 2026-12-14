// Minimal scroll helpers kept lightweight without smooth-scroll libraries.
export const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
