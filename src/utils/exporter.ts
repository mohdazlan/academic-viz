// src/utils/exporter.ts

import { StudentData } from './csvParser';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export const exportToCSV = (data: StudentData[], filename: string) => {
  if (data.length === 0) return;
  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(','),
    ...data.map(row => headers.map(header => row[header as keyof StudentData]).join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  if (link.href) {
    URL.revokeObjectURL(link.href);
  }
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const exportToPDF = (data: StudentData[], filename: string) => {
  if (data.length === 0) return;
  const doc = new jsPDF();
  const tableColumn = Object.keys(data[0]);
  const tableRows = data.map(row =>
    tableColumn.map(col => row[col as keyof StudentData])
  );

  autoTable(doc, {
    head: [tableColumn],
    body: tableRows,
  });

  doc.save(filename);
};
