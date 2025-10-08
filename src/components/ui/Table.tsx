import React from 'react';
interface TableProps {
  children: React.ReactNode;
  className?: string;
}
export function Table({
  children,
  className = ''
}: TableProps) {
  return <div className={`overflow-x-auto ${className}`}>
      <table className="min-w-full divide-y divide-gray-200">{children}</table>
    </div>;
}
interface TableHeadProps {
  children: React.ReactNode;
  className?: string;
}
export function TableHead({
  children,
  className = ''
}: TableHeadProps) {
  return <thead className={`bg-gray-50 ${className}`}>{children}</thead>;
}
interface TableBodyProps {
  children: React.ReactNode;
  className?: string;
}
export function TableBody({
  children,
  className = ''
}: TableBodyProps) {
  return <tbody className={`bg-white divide-y divide-gray-200 ${className}`}>
      {children}
    </tbody>;
}
interface TableRowProps {
  children: React.ReactNode;
  className?: string;
}
export function TableRow({
  children,
  className = ''
}: TableRowProps) {
  return <tr className={`hover:bg-gray-50 ${className}`}>{children}</tr>;
}
interface TableCellProps {
  children: React.ReactNode;
  className?: string;
}
export function TableCell({
  children,
  className = ''
}: TableCellProps) {
  return <td className={`px-6 py-4 whitespace-nowrap ${className}`}>{children}</td>;
}
interface TableHeaderCellProps {
  children: React.ReactNode;
  className?: string;
}
export function TableHeaderCell({
  children,
  className = ''
}: TableHeaderCellProps) {
  return <th scope="col" className={`px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider ${className}`}>
      {children}
    </th>;
}