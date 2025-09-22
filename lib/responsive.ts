"use client";

import { useState, useEffect } from "react";

// Breakpoint definitions
export const breakpoints = {
  xs: 360,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

export type Breakpoint = keyof typeof breakpoints;

// Hook to get current breakpoint
export function useBreakpoint(): Breakpoint {
  const [breakpoint, setBreakpoint] = useState<Breakpoint>("xl");

  useEffect(() => {
    const updateBreakpoint = () => {
      const width = window.innerWidth;

      if (width < breakpoints.sm) {
        setBreakpoint("xs");
      } else if (width < breakpoints.md) {
        setBreakpoint("sm");
      } else if (width < breakpoints.lg) {
        setBreakpoint("md");
      } else if (width < breakpoints.xl) {
        setBreakpoint("lg");
      } else if (width < breakpoints["2xl"]) {
        setBreakpoint("xl");
      } else {
        setBreakpoint("2xl");
      }
    };

    updateBreakpoint();
    window.addEventListener("resize", updateBreakpoint);

    return () => window.removeEventListener("resize", updateBreakpoint);
  }, []);

  return breakpoint;
}

// Hook to check if current breakpoint matches
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia(query);
    setMatches(mediaQuery.matches);

    const handler = (event: MediaQueryListEvent) => {
      setMatches(event.matches);
    };

    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, [query]);

  return matches;
}

// Responsive utility functions
export const Responsive = {
  // Check if screen is mobile
  isMobile: () => useMediaQuery(`(max-width: ${breakpoints.md - 1}px)`),

  // Check if screen is tablet
  isTablet: () =>
    useMediaQuery(
      `(min-width: ${breakpoints.md}px) and (max-width: ${breakpoints.lg - 1}px)`,
    ),

  // Check if screen is desktop
  isDesktop: () => useMediaQuery(`(min-width: ${breakpoints.lg}px)`),

  // Get responsive grid columns
  getGridColumns: (breakpoint: Breakpoint): number => {
    switch (breakpoint) {
      case "xs":
      case "sm":
        return 1;
      case "md":
        return 2;
      case "lg":
        return 3;
      case "xl":
        return 4;
      case "2xl":
        return 5;
      default:
        return 3;
    }
  },

  // Get responsive spacing
  getSpacing: (breakpoint: Breakpoint): string => {
    switch (breakpoint) {
      case "xs":
      case "sm":
        return "space-y-2";
      case "md":
        return "space-y-4";
      case "lg":
      case "xl":
      case "2xl":
        return "space-y-6";
      default:
        return "space-y-4";
    }
  },

  // Get responsive padding
  getPadding: (breakpoint: Breakpoint): string => {
    switch (breakpoint) {
      case "xs":
      case "sm":
        return "p-4";
      case "md":
        return "p-6";
      case "lg":
      case "xl":
      case "2xl":
        return "p-8";
      default:
        return "p-6";
    }
  },

  // Get responsive text size
  getTextSize: (
    breakpoint: Breakpoint,
    size: "sm" | "md" | "lg" | "xl",
  ): string => {
    const sizes = {
      sm: {
        xs: "text-xs",
        sm: "text-sm",
        md: "text-sm",
        lg: "text-base",
        xl: "text-base",
        "2xl": "text-lg",
      },
      md: {
        xs: "text-sm",
        sm: "text-base",
        md: "text-base",
        lg: "text-lg",
        xl: "text-lg",
        "2xl": "text-xl",
      },
      lg: {
        xs: "text-base",
        sm: "text-lg",
        md: "text-lg",
        lg: "text-xl",
        xl: "text-xl",
        "2xl": "text-2xl",
      },
      xl: {
        xs: "text-lg",
        sm: "text-xl",
        md: "text-xl",
        lg: "text-2xl",
        xl: "text-2xl",
        "2xl": "text-3xl",
      },
    };

    return sizes[size][breakpoint];
  },
};

// Container utilities
export const Container = {
  // Get responsive container classes
  getClasses: (breakpoint: Breakpoint): string => {
    const baseClasses = "mx-auto px-4";

    switch (breakpoint) {
      case "xs":
      case "sm":
        return `${baseClasses} max-w-full`;
      case "md":
        return `${baseClasses} max-w-2xl`;
      case "lg":
        return `${baseClasses} max-w-4xl`;
      case "xl":
        return `${baseClasses} max-w-6xl`;
      case "2xl":
        return `${baseClasses} max-w-7xl`;
      default:
        return `${baseClasses} max-w-6xl`;
    }
  },

  // Get responsive grid classes
  getGridClasses: (breakpoint: Breakpoint, itemCount: number): string => {
    const baseClasses = "grid gap-4";

    if (itemCount === 1) return `${baseClasses} grid-cols-1`;

    switch (breakpoint) {
      case "xs":
      case "sm":
        return `${baseClasses} grid-cols-1`;
      case "md":
        return `${baseClasses} grid-cols-2`;
      case "lg":
        return `${baseClasses} grid-cols-3`;
      case "xl":
        return `${baseClasses} grid-cols-4`;
      case "2xl":
        return `${baseClasses} grid-cols-5`;
      default:
        return `${baseClasses} grid-cols-3`;
    }
  },
};
