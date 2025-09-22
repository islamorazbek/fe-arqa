import { ChartData } from "@/components/dashboard-chart";

export function exportToCSV(
  data: ChartData[],
  filename: string = "dashboard-data",
) {
  if (!data || data.length === 0) {
    alert("No data to export");
    return;
  }

  // Create CSV headers
  const headers = ["Date", "Revenue", "Orders"];

  // Create CSV rows
  const rows = data.map((item) => [
    item.date,
    item.revenue.toString(),
    item.orders.toString(),
  ]);

  // Combine headers and rows
  const csvContent = [headers, ...rows]
    .map((row) => row.map((field) => `"${field}"`).join(","))
    .join("\n");

  // Create and download file
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");

  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `${filename}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
