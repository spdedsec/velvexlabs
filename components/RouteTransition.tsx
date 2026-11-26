"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";

export function RouteTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isFirstRender = useRef(true);
  const [transitionKey, setTransitionKey] = useState<string | null>(null);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    setTransitionKey(pathname);
  }, [pathname]);

  return (
    <>
      {transitionKey && (
        <div
          key={`bar-${transitionKey}`}
          className="route-progress"
          aria-hidden="true"
        />
      )}
      <div
        key={transitionKey ?? "initial"}
        className={transitionKey ? "page-switch-enter" : undefined}
      >
        {children}
      </div>
    </>
  );
}
