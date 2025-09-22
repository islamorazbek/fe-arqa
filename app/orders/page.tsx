"use client";

import { Plus } from "lucide-react";
import { useState, useEffect } from "react";
import { OrderDetailsDialog } from "@/components/order-details-dialog";
import { OrdersTable } from "@/components/orders-table";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useOrdersData, Order, OrdersFilters } from "@/hooks/use-orders-data";
import { useDebounce } from "@/hooks/use-performance";
import { A11y } from "@/lib/accessibility";
import { AppStorage } from "@/lib/local-storage";

export default function Orders() {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [filters, setFilters] = useState<OrdersFilters>(() =>
    AppStorage.getOrdersFilters(),
  );

  // Debounce filters to prevent excessive API calls
  const debouncedFilters = useDebounce(filters, 300);

  const { data, isLoading, error } = useOrdersData(debouncedFilters);

  // Persist filters to localStorage
  useEffect(() => {
    AppStorage.setOrdersFilters(filters);
  }, [filters]);

  const handleOrderClick = (order: Order) => {
    setSelectedOrder(order);
    setIsDialogOpen(true);
    A11y.announce(`Открыт заказ ${order.id}`);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setSelectedOrder(null);
  };

  const handleFiltersChange = (newFilters: OrdersFilters) => {
    setFilters(newFilters);
  };

  if (error) {
    return (
      <div className="space-y-6" role="main" aria-label="Orders">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Заказы</h1>
          <p className="text-muted-foreground">
            Управление и отслеживание заказов клиентов.
          </p>
        </div>
        <div className="text-center py-12" role="alert" aria-live="polite">
          <p className="text-red-600">Ошибка загрузки данных заказов</p>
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
    <div className="space-y-6" role="main" aria-label="Orders">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Заказы</h1>
          <p className="text-muted-foreground">
            Управление и отслеживание заказов клиентов.
          </p>
        </div>
        <Button className={A11y.focusVisible} aria-label="Создать новый заказ">
          <Plus className="mr-2 h-4 w-4" aria-hidden="true" />
          Новый заказ
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Всего заказов</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data?.total || 0}</div>
            <p className="text-xs text-muted-foreground">За все время</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Новые заказы</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {data?.orders.filter((order) => order.status === "new").length ||
                0}
            </div>
            <p className="text-xs text-muted-foreground">Требуют обработки</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">В обработке</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {data?.orders.filter((order) => order.status === "processing")
                .length || 0}
            </div>
            <p className="text-xs text-muted-foreground">
              Готовятся к отправке
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Отправлены</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {data?.orders.filter((order) => order.status === "shipped")
                .length || 0}
            </div>
            <p className="text-xs text-muted-foreground">В пути к клиенту</p>
          </CardContent>
        </Card>
      </div>

      {/* Orders Table */}
      <Card>
        <CardHeader>
          <CardTitle>Список заказов</CardTitle>
        </CardHeader>
        <CardContent>
          <OrdersTable
            data={data}
            isLoading={isLoading}
            filters={filters}
            onFiltersChange={handleFiltersChange}
            onOrderClick={handleOrderClick}
          />
        </CardContent>
      </Card>

      {/* Order Details Dialog */}
      <OrderDetailsDialog
        order={selectedOrder}
        isOpen={isDialogOpen}
        onClose={handleCloseDialog}
      />
    </div>
  );
}
