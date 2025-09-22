"use client";

// Accessibility utilities
export const A11y = {
  // Generate unique IDs for form elements
  generateId: (prefix: string = "id") =>
    `${prefix}-${Math.random().toString(36).substr(2, 9)}`,

  // ARIA live region for announcements
  announce: (message: string, priority: "polite" | "assertive" = "polite") => {
    const announcement = document.createElement("div");
    announcement.setAttribute("aria-live", priority);
    announcement.setAttribute("aria-atomic", "true");
    announcement.className = "sr-only";
    announcement.textContent = message;

    document.body.appendChild(announcement);

    // Remove after announcement
    setTimeout(() => {
      document.body.removeChild(announcement);
    }, 1000);
  },

  // Focus management
  trapFocus: (element: HTMLElement) => {
    const focusableElements = element.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    );
    const firstElement = focusableElements[0] as HTMLElement;
    const lastElement = focusableElements[
      focusableElements.length - 1
    ] as HTMLElement;

    const handleTabKey = (e: KeyboardEvent) => {
      if (e.key === "Tab") {
        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
          }
        }
      }
    };

    element.addEventListener("keydown", handleTabKey);
    firstElement?.focus();

    return () => {
      element.removeEventListener("keydown", handleTabKey);
    };
  },

  // Skip to content link
  createSkipLink: (targetId: string, text: string = "Skip to main content") => {
    const skipLink = document.createElement("a");
    skipLink.href = `#${targetId}`;
    skipLink.textContent = text;
    skipLink.className =
      "sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md";
    return skipLink;
  },

  // Screen reader only text
  srOnly: "sr-only",

  // Focus visible styles
  focusVisible:
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",

  // High contrast mode support
  highContrast: "contrast-more:border-2 contrast-more:border-current",
};

// Keyboard navigation utilities
export const Keyboard = {
  // Common key codes
  ENTER: "Enter",
  SPACE: " ",
  ESCAPE: "Escape",
  ARROW_UP: "ArrowUp",
  ARROW_DOWN: "ArrowDown",
  ARROW_LEFT: "ArrowLeft",
  ARROW_RIGHT: "ArrowRight",
  HOME: "Home",
  END: "End",
  TAB: "Tab",

  // Check if key is navigation key
  isNavigationKey: (key: string) =>
    [
      Keyboard.ARROW_UP,
      Keyboard.ARROW_DOWN,
      Keyboard.ARROW_LEFT,
      Keyboard.ARROW_RIGHT,
      Keyboard.HOME,
      Keyboard.END,
    ].includes(key),

  // Check if key is activation key
  isActivationKey: (key: string) =>
    [Keyboard.ENTER, Keyboard.SPACE].includes(key),
};

// Color contrast utilities
export const Contrast = {
  // Check if color combination meets WCAG AA standards
  getContrastRatio: (_color1: string, _color2: string): number => {
    // Simplified contrast calculation
    // In a real app, you'd use a proper color contrast library
    return 4.5; // Placeholder
  },

  // Get accessible text color for background
  getAccessibleTextColor: (backgroundColor: string): string => {
    // Simplified logic - in real app, use proper color analysis
    return backgroundColor === "#ffffff" ? "#000000" : "#ffffff";
  },
};

// Motion and animation utilities
export const Motion = {
  // Respect user's motion preferences
  prefersReducedMotion: () => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  },

  // Get appropriate animation duration
  getDuration: (baseDuration: number = 200): number => {
    return Motion.prefersReducedMotion() ? 0 : baseDuration;
  },

  // Safe animation classes
  safeTransition: "transition-colors duration-200 ease-in-out",
  safeTransform: "transform transition-transform duration-200 ease-in-out",
};
