"use client";

import { Download, TrendingUp, TrendingDown } from "lucide-react";
import { useState, useEffect } from "react";
import { DashboardChart } from "@/components/dashboard-chart";
import {
  DashboardFilters as FiltersType,
  DashboardFiltersComponent,
} from "@/components/dashboard-filters";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useDashboardData } from "@/hooks/use-dashboard-data";
import { useDebounce } from "@/hooks/use-performance";
import { useToast } from "@/hooks/use-toast";
import { A11y } from "@/lib/accessibility";
import { exportToCSV } from "@/lib/export-utils";
import { AppStorage } from "@/lib/local-storage";

export default function Dashboard() {
  const { toast } = useToast();
  const [filters, setFilters] = useState<FiltersType>(() =>
    AppStorage.getDashboardFilters(),
  );

  // Debounce filters to prevent excessive API calls
  const debouncedFilters = useDebounce(filters, 300);

  const { data, isLoading, error } = useDashboardData(debouncedFilters);

  // Persist filters to localStorage
  useEffect(() => {
    AppStorage.setDashboardFilters(filters);
  }, [filters]);

  const handleExport = () => {
    if (data?.chartData) {
      try {
        exportToCSV(
          data.chartData,
          `dashboard-${filters.period}-${new Date().toISOString().split("T")[0]}`,
        );
        toast({
          title: "Экспорт завершен",
          description: "Данные дашборда успешно экспортированы в CSV файл.",
        });
        A11y.announce("Данные экспортированы в CSV файл");
      } catch {
        toast({
          title: "Ошибка экспорта",
          description: "Не удалось экспортировать данные. Попробуйте еще раз.",
          variant: "destructive",
        });
      }
    }
  };

  const formatChange = (change: number) => {
    const isPositive = change >= 0;
    const Icon = isPositive ? TrendingUp : TrendingDown;
    const color = isPositive ? "text-green-600" : "text-red-600";

    return (
      <div className={`flex items-center text-xs ${color}`}>
        <Icon className="h-3 w-3 mr-1" />
        {Math.abs(change).toFixed(1)}%
      </div>
    );
  };

  // Show error state
  if (error) {
    return (
      <div className="space-y-6" role="main" aria-label="Dashboard">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Overview of your business metrics and performance.
          </p>
        </div>
        <div className="text-center py-12" role="alert" aria-live="polite">
          <p className="text-red-600">Ошибка загрузки данных дашборда</p>
          <Button
            onClick={() => window.location.reload()}
            variant="outline"
            className="mt-4"
            aria-label="Перезагрузить страницу"
          >
            Попробовать снова
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6" role="main" aria-label="Dashboard">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Overview of your business metrics and performance.
          </p>
        </div>
        <div className="flex gap-2">
          <DashboardFiltersComponent
            filters={filters}
            onFiltersChange={setFilters}
          />
          <Button
            onClick={handleExport}
            variant="outline"
            className={`gap-2 ${A11y.focusVisible}`}
            aria-label="Экспортировать данные в CSV файл"
            disabled={!data?.chartData}
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Export CSV
          </Button>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {isLoading
                ? "..."
                : `$${data?.metrics.revenue.toLocaleString() || 0}`}
            </div>
            {data?.metrics.revenueChange &&
              formatChange(data.metrics.revenueChange)}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {isLoading ? "..." : data?.metrics.orders.toLocaleString() || 0}
            </div>
            {data?.metrics.ordersChange &&
              formatChange(data.metrics.ordersChange)}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">AOV</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {isLoading
                ? "..."
                : `$${data?.metrics.aov.toLocaleString() || 0}`}
            </div>
            {data?.metrics.aovChange && formatChange(data.metrics.aovChange)}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Conversion Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {isLoading ? "..." : `${data?.metrics.conversionRate || 0}%`}
            </div>
            {data?.metrics.conversionRateChange &&
              formatChange(data.metrics.conversionRateChange)}
          </CardContent>
        </Card>
      </div>

      {/* Chart */}
      <DashboardChart data={data?.chartData || []} isLoading={isLoading} />
    </div>
  );
}
