"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  total: number;
}

export interface Order {
  id: string;
  date: string;
  customer: {
    id: string;
    name: string;
    email: string;
  };
  city: string;
  channel: "web" | "mobile" | "offline";
  status: "new" | "processing" | "shipped" | "delivered" | "cancelled";
  total: number;
  items: OrderItem[];
  comment?: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrdersResponse {
  orders: Order[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface OrdersFilters {
  search?: string;
  status?: string;
  city?: string;
  channel?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  page?: number;
  limit?: number;
}

// Mock data generator
const generateMockOrders = (): Order[] => {
  const cities = ["Алматы", "Астана", "Шымкент", "Актобе", "Тараз"];
  const channels: Array<"web" | "mobile" | "offline"> = [
    "web",
    "mobile",
    "offline",
  ];
  const statuses: Array<
    "new" | "processing" | "shipped" | "delivered" | "cancelled"
  > = ["new", "processing", "shipped", "delivered", "cancelled"];
  const customers = [
    { id: "1", name: "Айдар Нурланов", email: "aidar@example.com" },
    { id: "2", name: "Асель Касымова", email: "asel@example.com" },
    { id: "3", name: "Данияр Жумабеков", email: "daniyar@example.com" },
    { id: "4", name: "Жанар Толеуова", email: "zhanar@example.com" },
    { id: "5", name: "Ерлан Сатыбалдиев", email: "erlan@example.com" },
  ];

  const products = [
    { name: "iPhone 15 Pro", price: 450000 },
    { name: "Samsung Galaxy S24", price: 380000 },
    { name: "MacBook Air M2", price: 650000 },
    { name: "iPad Pro", price: 320000 },
    { name: "AirPods Pro", price: 120000 },
    { name: "Apple Watch", price: 180000 },
  ];

  const orders: Order[] = [];

  for (let i = 1; i <= 50; i++) {
    const customer = customers[Math.floor(Math.random() * customers.length)];
    const city = cities[Math.floor(Math.random() * cities.length)];
    const channel = channels[Math.floor(Math.random() * channels.length)];
    const status = statuses[Math.floor(Math.random() * statuses.length)];

    // Generate 1-3 items per order
    const itemCount = Math.floor(Math.random() * 3) + 1;
    const items: OrderItem[] = [];
    let orderTotal = 0;

    for (let j = 0; j < itemCount; j++) {
      const product = products[Math.floor(Math.random() * products.length)];
      const quantity = Math.floor(Math.random() * 3) + 1;
      const itemTotal = product.price * quantity;

      items.push({
        id: `${i}-${j}`,
        name: product.name,
        quantity,
        price: product.price,
        total: itemTotal,
      });

      orderTotal += itemTotal;
    }

    const date = new Date();
    date.setDate(date.getDate() - Math.floor(Math.random() * 30));

    orders.push({
      id: `ORD-${String(i).padStart(4, "0")}`,
      date: date.toISOString().split("T")[0],
      customer,
      city,
      channel,
      status,
      total: orderTotal,
      items,
      comment: Math.random() > 0.7 ? "Срочный заказ" : undefined,
      createdAt: date.toISOString(),
      updatedAt: date.toISOString(),
    });
  }

  return orders.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
};

const mockOrders = generateMockOrders();

export function useOrdersData(filters: OrdersFilters = {}) {
  return useQuery({
    queryKey: ["orders", filters],
    queryFn: async (): Promise<OrdersResponse> => {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 500));

      let filteredOrders = [...mockOrders];

      // Apply search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        filteredOrders = filteredOrders.filter(
          (order) =>
            order.id.toLowerCase().includes(searchLower) ||
            order.customer.name.toLowerCase().includes(searchLower) ||
            order.customer.email.toLowerCase().includes(searchLower) ||
            order.city.toLowerCase().includes(searchLower),
        );
      }

      // Apply status filter
      if (filters.status && filters.status !== "all") {
        filteredOrders = filteredOrders.filter(
          (order) => order.status === filters.status,
        );
      }

      // Apply city filter
      if (filters.city && filters.city !== "all") {
        filteredOrders = filteredOrders.filter(
          (order) => order.city === filters.city,
        );
      }

      // Apply channel filter
      if (filters.channel && filters.channel !== "all") {
        filteredOrders = filteredOrders.filter(
          (order) => order.channel === filters.channel,
        );
      }

      // Apply sorting
      if (filters.sortBy) {
        filteredOrders.sort((a, b) => {
          let aValue: any;
          let bValue: any;

          switch (filters.sortBy) {
            case "id":
              aValue = a.id;
              bValue = b.id;
              break;
            case "date":
              aValue = new Date(a.date);
              bValue = new Date(b.date);
              break;
            case "customer":
              aValue = a.customer.name;
              bValue = b.customer.name;
              break;
            case "city":
              aValue = a.city;
              bValue = b.city;
              break;
            case "channel":
              aValue = a.channel;
              bValue = b.channel;
              break;
            case "status":
              aValue = a.status;
              bValue = b.status;
              break;
            case "total":
              aValue = a.total;
              bValue = b.total;
              break;
            default:
              return 0;
          }

          if (aValue < bValue) return filters.sortOrder === "asc" ? -1 : 1;
          if (aValue > bValue) return filters.sortOrder === "asc" ? 1 : -1;
          return 0;
        });
      }

      // Apply pagination
      const page = filters.page || 1;
      const limit = filters.limit || 10;
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const paginatedOrders = filteredOrders.slice(startIndex, endIndex);

      return {
        orders: paginatedOrders,
        total: filteredOrders.length,
        page,
        limit,
        totalPages: Math.ceil(filteredOrders.length / limit),
      };
    },
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
}

export function useUpdateOrderStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      orderId,
      status,
    }: {
      orderId: string;
      status: string;
    }) => {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Update mock data
      const orderIndex = mockOrders.findIndex((order) => order.id === orderId);
      if (orderIndex !== -1) {
        mockOrders[orderIndex].status = status as any;
        mockOrders[orderIndex].updatedAt = new Date().toISOString();
      }

      return { orderId, status };
    },
    onSuccess: () => {
      // Invalidate and refetch orders
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
}
