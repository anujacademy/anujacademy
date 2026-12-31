/**
 * Pure JavaScript accordion toggle helper for FAQ section.
 */

export function getNextFaqId(currentOpenId, clickedId) {
  return currentOpenId === clickedId ? null : clickedId;
}
