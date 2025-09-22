"use client";

import { Plus, Users, TrendingUp, Star } from "lucide-react";
import { useState, useEffect } from "react";
import { CustomerTimelineDialog } from "@/components/customer-timeline-dialog";
import { CustomersList } from "@/components/customers-list";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  useCustomersData,
  Customer,
  CustomersFilters,
} from "@/hooks/use-customers-data";
import { useDebounce } from "@/hooks/use-performance";
import { A11y } from "@/lib/accessibility";
import { AppStorage } from "@/lib/local-storage";

export default function Customers() {
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(
    null,
  );
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [filters, setFilters] = useState<CustomersFilters>(() =>
    AppStorage.getCustomersFilters(),
  );

  // Debounce filters to prevent excessive API calls
  const debouncedFilters = useDebounce(filters, 300);

  const { data, isLoading, error } = useCustomersData(debouncedFilters);

  // Persist filters to localStorage
  useEffect(() => {
    AppStorage.setCustomersFilters(filters);
  }, [filters]);

  const handleCustomerClick = (customer: Customer) => {
    setSelectedCustomer(customer);
    setIsDialogOpen(true);
    A11y.announce(`Открыт профиль клиента ${customer.name}`);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setSelectedCustomer(null);
  };

  const handleFiltersChange = (newFilters: CustomersFilters) => {
    setFilters(newFilters);
  };

  if (error) {
    return (
      <div className="space-y-6" role="main" aria-label="Customers">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Клиенты</h1>
          <p className="text-muted-foreground">
            Управление клиентской базой и отношениями.
          </p>
        </div>
        <div className="text-center py-12" role="alert" aria-live="polite">
          <p className="text-red-600">Ошибка загрузки данных клиентов</p>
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
    <div className="space-y-6" role="main" aria-label="Customers">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Клиенты</h1>
          <p className="text-muted-foreground">
            Управление клиентской базой и отношениями.
          </p>
        </div>
        <Button
          className={A11y.focusVisible}
          aria-label="Добавить нового клиента"
        >
          <Plus className="mr-2 h-4 w-4" aria-hidden="true" />
          Добавить клиента
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Всего клиентов
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data?.total || 0}</div>
            <p className="text-xs text-muted-foreground">Зарегистрировано</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Активные клиенты
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {data?.customers.filter(
                (customer) => customer.status === "active",
              ).length || 0}
            </div>
            <p className="text-xs text-muted-foreground">Совершили заказы</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">VIP клиенты</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {data?.customers.filter((customer) => customer.status === "vip")
                .length || 0}
            </div>
            <p className="text-xs text-muted-foreground">Высокий LTV</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Средний LTV</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {data?.customers.length
                ? new Intl.NumberFormat("ru-RU", {
                    style: "currency",
                    currency: "KZT",
                    minimumFractionDigits: 0,
                  }).format(
                    data.customers.reduce((sum, c) => sum + c.totalSpent, 0) /
                      data.customers.length,
                  )
                : "₸0"}
            </div>
            <p className="text-xs text-muted-foreground">На клиента</p>
          </CardContent>
        </Card>
      </div>

      {/* Customers List */}
      <Card>
        <CardHeader>
          <CardTitle>Список клиентов</CardTitle>
        </CardHeader>
        <CardContent>
          <CustomersList
            data={data}
            isLoading={isLoading}
            filters={filters}
            onFiltersChange={handleFiltersChange}
            onCustomerClick={handleCustomerClick}
          />
        </CardContent>
      </Card>

      {/* Customer Timeline Dialog */}
      <CustomerTimelineDialog
        customer={selectedCustomer}
        isOpen={isDialogOpen}
        onClose={handleCloseDialog}
      />
    </div>
  );
}
