import Papa from 'papaparse';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

function formatReadableDate(isoString) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString || '—';
  return date.toLocaleString();
}

export function exportOrdersToCsv(orders = [], filenamePrefix = 'wa-orders') {
  const rows = orders.map((order) => ({
    OrderID: order.orderId,
    CustomerName: order.customerName,
    Item: order.item,
    Address: order.address,
    Phone: order.phone,
    Status: order.status,
    CreatedAt: formatReadableDate(order.createdAt),
  }));

  const csv = Papa.unparse(rows);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `${filenamePrefix}-${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function exportOrdersToPdf(orders = [], filterLabel = 'All') {
  const doc = new jsPDF({ orientation: 'landscape' });

  doc.setFontSize(16);
  doc.setTextColor(16, 185, 129);
  doc.text('WA ORDER SYS — Orders Report', 14, 16);

  doc.setFontSize(10);
  doc.setTextColor(100, 116, 139);
  doc.text(
    `Filter: ${filterLabel}  |  Total Records: ${orders.length}  |  Generated: ${new Date().toLocaleString()}`,
    14,
    23
  );

  const body = orders.map((order) => [
    order.orderId.slice(0, 10),
    order.customerName,
    order.item,
    order.address,
    order.phone,
    String(order.status || '').toUpperCase(),
    formatReadableDate(order.createdAt),
  ]);

  autoTable(doc, {
    startY: 28,
    head: [['Order ID', 'Customer', 'Item', 'Address', 'Phone', 'Status', 'Date']],
    body,
    styles: { fontSize: 9, cellPadding: 3 },
    headStyles: { fillColor: [16, 185, 129], textColor: [255, 255, 255] },
  });

  doc.save(`wa-orders-${filterLabel.toLowerCase()}-${new Date().toISOString().slice(0, 10)}.pdf`);
}