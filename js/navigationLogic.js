/**
 * Navigation state & route helpers separated from JSX and CSS.
 */

export function normalizeRoutePath(pathname) {
  if (!pathname) return "/";
  if (pathname === "/") return "/";
  return pathname.endsWith("/") ? pathname : `${pathname}/`;
}

export function isRouteActive(currentPathname, targetHref) {
  const normalizedCurrent = normalizeRoutePath(currentPathname);
  const normalizedTarget = normalizeRoutePath(targetHref);
  return normalizedCurrent === normalizedTarget;
}

export function attachEscapeKeyHandler(isOpen, onClose) {
  if (!isOpen || typeof window === "undefined") {
    return () => {};
  }

  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      onClose();
    }
  };

  window.addEventListener("keydown", handleKeyDown);
  return () => window.removeEventListener("keydown", handleKeyDown);
}
