"use client";

// Generic localStorage utility with error handling
export class LocalStorage {
  private static isAvailable(): boolean {
    if (typeof window === "undefined") return false;
    try {
      const test = "__localStorage_test__";
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      return true;
    } catch {
      return false;
    }
  }

  static get<T>(key: string, defaultValue: T): T {
    if (!this.isAvailable()) return defaultValue;

    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch {
      return defaultValue;
    }
  }

  static set<T>(key: string, value: T): void {
    if (!this.isAvailable()) return;

    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Silently fail if localStorage is full or blocked
    }
  }

  static remove(key: string): void {
    if (!this.isAvailable()) return;

    try {
      localStorage.removeItem(key);
    } catch {
      // Silently fail
    }
  }
}

// Specific utilities for our app
export const AppStorage = {
  // Dashboard filters
  getDashboardFilters: () =>
    LocalStorage.get("dashboard-filters", {
      period: "30d",
      channel: "all",
      city: "all",
    }),

  setDashboardFilters: (filters: any) =>
    LocalStorage.set("dashboard-filters", filters),

  // Orders filters
  getOrdersFilters: () =>
    LocalStorage.get("orders-filters", {
      page: 1,
      limit: 10,
      sortBy: "date",
      sortOrder: "desc" as const,
    }),

  setOrdersFilters: (filters: any) =>
    LocalStorage.set("orders-filters", filters),

  // Customers filters
  getCustomersFilters: () =>
    LocalStorage.get("customers-filters", {
      page: 1,
      limit: 12,
      viewMode: "cards" as const,
    }),

  setCustomersFilters: (filters: any) =>
    LocalStorage.set("customers-filters", filters),

  // Theme
  getTheme: () => LocalStorage.get("theme", "system"),

  setTheme: (theme: string) => LocalStorage.set("theme", theme),

  // User preferences
  getPreferences: () =>
    LocalStorage.get("user-preferences", {
      sidebarCollapsed: false,
      density: "comfortable" as const,
      animations: true,
    }),

  setPreferences: (preferences: any) =>
    LocalStorage.set("user-preferences", preferences),
};
