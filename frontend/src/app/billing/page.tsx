'use client';
import { useState } from 'react';
import { Plus, Eye, Edit, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import MainLayout from '@/components/Layout/MainLayout';
import { RoleGuard } from '@/components/auth/RoleGuard';
import { format } from 'date-fns';

interface Invoice {
  id: number;
  invoice_number: string;
  patient_name: string;
  issue_date: string;
  due_date: string;
  total_amount: number;
  paid_amount: number;
  status: string;
}

export default function BillingPage() {
  const [invoices] = useState<Invoice[]>([
    {
      id: 1,
      invoice_number: 'INV-001',
      patient_name: 'Alice Wilson',
      issue_date: '2024-01-15',
      due_date: '2024-02-15',
      total_amount: 250.00,
      paid_amount: 250.00,
      status: 'paid'
    },
    {
      id: 2,
      invoice_number: 'INV-002',
      patient_name: 'Bob Brown',
      issue_date: '2024-01-20',
      due_date: '2024-02-20',
      total_amount: 180.00,
      paid_amount: 0.00,
      status: 'sent'
    },
    {
      id: 3,
      invoice_number: 'INV-003',
      patient_name: 'Carol Davis',
      issue_date: '2024-01-10',
      due_date: '2024-02-10',
      total_amount: 320.00,
      paid_amount: 0.00,
      status: 'overdue'
    }
  ]);
  const [loading] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800';
      case 'sent': return 'bg-blue-100 text-blue-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
      case 'cancelled': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <MainLayout>
      <RoleGuard resource="billing">
        <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Billing & Invoices</h1>
            <p className="text-gray-600 mt-2">Manage invoices and payments</p>
          </div>
          <Button className="mt-4 sm:mt-0">
            <Plus className="h-4 w-4 mr-2" />
            Create Invoice
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Outstanding</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">$500.00</div>
              <p className="text-xs text-gray-500">2 unpaid invoices</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">This Month</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">$750.00</div>
              <p className="text-xs text-gray-500">3 invoices</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Paid This Month</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">$250.00</div>
              <p className="text-xs text-gray-500">1 payment</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Average Invoice</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">$250.00</div>
              <p className="text-xs text-gray-500">Last 30 days</p>
            </CardContent>
          </Card>
        </div>

        {/* Invoices Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <CreditCard className="h-5 w-5 mr-2" />
              Recent Invoices
            </CardTitle>
            <CardDescription>
              Manage your practice invoices and payments
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-3">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Invoice #</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Patient</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Issue Date</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Due Date</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Total</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Paid</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoices.map((invoice) => (
                      <tr key={invoice.id} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-4 font-medium">{invoice.invoice_number}</td>
                        <td className="py-3 px-4">{invoice.patient_name}</td>
                        <td className="py-3 px-4">{format(new Date(invoice.issue_date), 'MMM dd, yyyy')}</td>
                        <td className="py-3 px-4">{format(new Date(invoice.due_date), 'MMM dd, yyyy')}</td>
                        <td className="py-3 px-4">${invoice.total_amount.toFixed(2)}</td>
                        <td className="py-3 px-4">${invoice.paid_amount.toFixed(2)}</td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(invoice.status)}`}>
                            {invoice.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex space-x-2">
                            <Button variant="ghost" size="icon">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {invoices.length === 0 && !loading && (
              <div className="text-center py-12">
                <CreditCard className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No invoices found</h3>
                <p className="text-gray-600 mb-4">Get started by creating your first invoice</p>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Invoice
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
        </div>
      </RoleGuard>
    </MainLayout>
  );
}