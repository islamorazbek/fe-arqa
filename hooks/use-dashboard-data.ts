"use client";

import { useQuery } from "@tanstack/react-query";
import { DashboardFilters } from "@/components/dashboard-filters";

interface DashboardMetrics {
  revenue: number;
  orders: number;
  aov: number;
  conversionRate: number;
  revenueChange: number;
  ordersChange: number;
  aovChange: number;
  conversionRateChange: number;
}

interface ChartData {
  date: string;
  revenue: number;
  orders: number;
}

interface DashboardData {
  metrics: DashboardMetrics;
  chartData: ChartData[];
}

// Mock data generator
const generateMockData = (filters: DashboardFilters): DashboardData => {
  const days = filters.period === "7d" ? 7 : filters.period === "30d" ? 30 : 90;
  const chartData: ChartData[] = [];

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split("T")[0];

    // Generate realistic mock data with some randomness
    const baseRevenue = 1000 + Math.random() * 2000;
    const baseOrders = 10 + Math.random() * 50;

    chartData.push({
      date: dateStr,
      revenue: Math.round(baseRevenue),
      orders: Math.round(baseOrders),
    });
  }

  // Calculate metrics from chart data
  const totalRevenue = chartData.reduce((sum, item) => sum + item.revenue, 0);
  const totalOrders = chartData.reduce((sum, item) => sum + item.orders, 0);
  const aov = totalOrders > 0 ? totalRevenue / totalOrders : 0;
  const conversionRate = 2.5 + Math.random() * 2; // Mock conversion rate

  return {
    metrics: {
      revenue: Math.round(totalRevenue),
      orders: totalOrders,
      aov: Math.round(aov),
      conversionRate: Math.round(conversionRate * 100) / 100,
      revenueChange: Math.round((Math.random() - 0.5) * 40 * 100) / 100,
      ordersChange: Math.round((Math.random() - 0.5) * 60 * 100) / 100,
      aovChange: Math.round((Math.random() - 0.5) * 30 * 100) / 100,
      conversionRateChange: Math.round((Math.random() - 0.5) * 20 * 100) / 100,
    },
    chartData,
  };
};

export function useDashboardData(filters: DashboardFilters) {
  return useQuery({
    queryKey: ["dashboard", filters],
    queryFn: async (): Promise<DashboardData> => {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return generateMockData(filters);
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
