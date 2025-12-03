import { atom } from "nanostores";

export const $currentBreakPoint = atom("lg");

export const setCurrentBreakPoint = (currentBreakPoint) => {
  $currentBreakPoint.set(currentBreakPoint);
};
