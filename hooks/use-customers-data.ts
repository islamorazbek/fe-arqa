"use client";

import { useQuery } from "@tanstack/react-query";
import { Order } from "./use-orders-data";

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone?: string;
  city: string;
  registrationDate: string;
  lastOrderDate?: string;
  totalOrders: number;
  totalSpent: number;
  averageOrderValue: number;
  status: "active" | "inactive" | "vip";
  avatar?: string;
  orders: Order[];
}

export interface CustomersResponse {
  customers: Customer[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface CustomersFilters {
  search?: string;
  city?: string;
  status?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  page?: number;
  limit?: number;
  viewMode?: "cards" | "table";
}

// Mock data generator
const generateMockCustomers = (): Customer[] => {
  const cities = ["Алматы", "Астана", "Шымкент", "Актобе", "Тараз"];
  const statuses: Array<"active" | "inactive" | "vip"> = [
    "active",
    "inactive",
    "vip",
  ];

  const customerNames = [
    { name: "Айдар Нурланов", email: "aidar@example.com" },
    { name: "Асель Касымова", email: "asel@example.com" },
    { name: "Данияр Жумабеков", email: "daniyar@example.com" },
    { name: "Жанар Толеуова", email: "zhanar@example.com" },
    { name: "Ерлан Сатыбалдиев", email: "erlan@example.com" },
    { name: "Мадина Абдуллаева", email: "madina@example.com" },
    { name: "Нурлан Кенжебаев", email: "nurlan@example.com" },
    { name: "Сауле Ибрагимова", email: "saule@example.com" },
    { name: "Темирлан Ахметов", email: "temirlan@example.com" },
    { name: "Айгуль Сейтжанова", email: "aigul@example.com" },
    { name: "Бекжан Толегенов", email: "bekzhan@example.com" },
    { name: "Гульнара Абдуллина", email: "gulnara@example.com" },
    { name: "Динара Касымова", email: "dinara@example.com" },
    { name: "Ержан Нурланов", email: "erzhan@example.com" },
    { name: "Жанат Ахметов", email: "zhanat@example.com" },
    { name: "Кайрат Сейтжанов", email: "kairat@example.com" },
    { name: "Ляззат Ибрагимова", email: "lyazzat@example.com" },
    { name: "Марат Кенжебаев", email: "marat@example.com" },
    { name: "Нургуль Абдуллаева", email: "nurgul@example.com" },
    { name: "Олжас Толегенов", email: "olzhas@example.com" },
  ];

  const customers: Customer[] = [];

  for (let i = 0; i < customerNames.length; i++) {
    const customer = customerNames[i];
    const city = cities[Math.floor(Math.random() * cities.length)];
    const status = statuses[Math.floor(Math.random() * statuses.length)];

    // Generate random order count (1-15 orders)
    const orderCount = Math.floor(Math.random() * 15) + 1;

    // Generate random total spent (50,000 - 2,000,000 KZT)
    const totalSpent = Math.floor(Math.random() * 1950000) + 50000;
    const averageOrderValue = Math.round(totalSpent / orderCount);

    // Generate registration date (last 2 years)
    const registrationDate = new Date();
    registrationDate.setDate(
      registrationDate.getDate() - Math.floor(Math.random() * 730),
    );

    // Generate last order date (within last 6 months, or null for inactive)
    let lastOrderDate: string | undefined;
    if (status !== "inactive") {
      const lastOrder = new Date();
      lastOrder.setDate(lastOrder.getDate() - Math.floor(Math.random() * 180));
      lastOrderDate = lastOrder.toISOString().split("T")[0];
    }

    // Generate phone number
    const phone = `+7 (${Math.floor(Math.random() * 900) + 100}) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 90) + 10}-${Math.floor(Math.random() * 90) + 10}`;

    customers.push({
      id: `CUST-${String(i + 1).padStart(3, "0")}`,
      name: customer.name,
      email: customer.email,
      phone,
      city,
      registrationDate: registrationDate.toISOString().split("T")[0],
      lastOrderDate,
      totalOrders: orderCount,
      totalSpent,
      averageOrderValue,
      status,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${customer.name}`,
      orders: [], // Will be populated separately
    });
  }

  return customers.sort((a, b) => b.totalSpent - a.totalSpent);
};

const mockCustomers = generateMockCustomers();

export function useCustomersData(filters: CustomersFilters = {}) {
  return useQuery({
    queryKey: ["customers", filters],
    queryFn: async (): Promise<CustomersResponse> => {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 500));

      let filteredCustomers = [...mockCustomers];

      // Apply search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        filteredCustomers = filteredCustomers.filter(
          (customer) =>
            customer.name.toLowerCase().includes(searchLower) ||
            customer.email.toLowerCase().includes(searchLower) ||
            customer.phone?.toLowerCase().includes(searchLower) ||
            customer.city.toLowerCase().includes(searchLower),
        );
      }

      // Apply city filter
      if (filters.city && filters.city !== "all") {
        filteredCustomers = filteredCustomers.filter(
          (customer) => customer.city === filters.city,
        );
      }

      // Apply status filter
      if (filters.status && filters.status !== "all") {
        filteredCustomers = filteredCustomers.filter(
          (customer) => customer.status === filters.status,
        );
      }

      // Apply sorting
      if (filters.sortBy) {
        filteredCustomers.sort((a, b) => {
          let aValue: any;
          let bValue: any;

          switch (filters.sortBy) {
            case "name":
              aValue = a.name;
              bValue = b.name;
              break;
            case "email":
              aValue = a.email;
              bValue = b.email;
              break;
            case "city":
              aValue = a.city;
              bValue = b.city;
              break;
            case "totalSpent":
              aValue = a.totalSpent;
              bValue = b.totalSpent;
              break;
            case "totalOrders":
              aValue = a.totalOrders;
              bValue = b.totalOrders;
              break;
            case "averageOrderValue":
              aValue = a.averageOrderValue;
              bValue = b.averageOrderValue;
              break;
            case "registrationDate":
              aValue = new Date(a.registrationDate);
              bValue = new Date(b.registrationDate);
              break;
            case "lastOrderDate":
              aValue = a.lastOrderDate
                ? new Date(a.lastOrderDate)
                : new Date(0);
              bValue = b.lastOrderDate
                ? new Date(b.lastOrderDate)
                : new Date(0);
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
      const limit = filters.limit || 12;
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const paginatedCustomers = filteredCustomers.slice(startIndex, endIndex);

      return {
        customers: paginatedCustomers,
        total: filteredCustomers.length,
        page,
        limit,
        totalPages: Math.ceil(filteredCustomers.length / limit),
      };
    },
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
}

export function useCustomerOrders(customerId: string) {
  return useQuery({
    queryKey: ["customer-orders", customerId],
    queryFn: async (): Promise<Order[]> => {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 300));

      // Generate mock orders for the customer
      const orderCount = Math.floor(Math.random() * 10) + 1;
      const orders: Order[] = [];

      for (let i = 0; i < orderCount; i++) {
        const orderDate = new Date();
        orderDate.setDate(
          orderDate.getDate() - Math.floor(Math.random() * 180),
        );

        const statuses: Array<
          "new" | "processing" | "shipped" | "delivered" | "cancelled"
        > = ["new", "processing", "shipped", "delivered", "cancelled"];
        const status = statuses[Math.floor(Math.random() * statuses.length)];

        const total = Math.floor(Math.random() * 500000) + 50000;

        orders.push({
          id: `ORD-${customerId}-${String(i + 1).padStart(3, "0")}`,
          date: orderDate.toISOString().split("T")[0],
          customer: {
            id: customerId,
            name: "Customer Name", // Will be replaced with actual customer data
            email: "customer@example.com",
          },
          city: "Алматы",
          channel: "web",
          status,
          total,
          items: [
            {
              id: `${i}-1`,
              name: "Product Name",
              quantity: Math.floor(Math.random() * 3) + 1,
              price: Math.floor(total / 2),
              total: Math.floor(total / 2),
            },
          ],
          createdAt: orderDate.toISOString(),
          updatedAt: orderDate.toISOString(),
        });
      }

      return orders.sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
      );
    },
    enabled: !!customerId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
