'use client';
import { useState, useEffect } from 'react';
import { Plus, Search, Filter, Eye, Edit, Send, AlertCircle, CheckCircle, Clock, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import MainLayout from '@/components/Layout/MainLayout';
import { RoleGuard } from '@/components/auth/RoleGuard';
import { format } from 'date-fns';

interface ClaimSummary {
  id: number;
  claim_number: string;
  patient_name: string;
  payer_name: string;
  service_date_from: string;
  service_date_to: string;
  total_charge_amount: number;
  total_paid_amount: number;
  status: string;
  created_at: string;
}

interface ClaimAnalytics {
  total_claims: number;
  total_charge_amount: number;
  total_paid_amount: number;
  pending_claims: number;
  denied_claims: number;
  paid_claims: number;
  average_days_to_payment: number;
  denial_rate: number;
  collection_rate: number;
}

export default function ClaimsPage() {
  const [claims, setClaims] = useState<ClaimSummary[]>([]);
  const [analytics, setAnalytics] = useState<ClaimAnalytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Mock data for demonstration
  useEffect(() => {
    const mockClaims: ClaimSummary[] = [
      {
        id: 1,
        claim_number: 'CLM000001',
        patient_name: 'John Smith',
        payer_name: 'Blue Cross Blue Shield',
        service_date_from: '2024-01-15',
        service_date_to: '2024-01-15',
        total_charge_amount: 250.00,
        total_paid_amount: 200.00,
        status: 'paid',
        created_at: '2024-01-15T10:30:00Z'
      },
      {
        id: 2,
        claim_number: 'CLM000002',
        patient_name: 'Sarah Johnson',
        payer_name: 'Aetna',
        service_date_from: '2024-01-20',
        service_date_to: '2024-01-20',
        total_charge_amount: 450.00,
        total_paid_amount: 0.00,
        status: 'submitted',
        created_at: '2024-01-20T14:15:00Z'
      },
      {
        id: 3,
        claim_number: 'CLM000003',
        patient_name: 'Mike Davis',
        payer_name: 'Medicare',
        service_date_from: '2024-01-25',
        service_date_to: '2024-01-25',
        total_charge_amount: 180.00,
        total_paid_amount: 0.00,
        status: 'denied',
        created_at: '2024-01-25T09:45:00Z'
      },
      {
        id: 4,
        claim_number: 'CLM000004',
        patient_name: 'Emily Wilson',
        payer_name: 'United Healthcare',
        service_date_from: '2024-01-30',
        service_date_to: '2024-01-30',
        total_charge_amount: 320.00,
        total_paid_amount: 0.00,
        status: 'draft',
        created_at: '2024-01-30T16:20:00Z'
      }
    ];

    const mockAnalytics: ClaimAnalytics = {
      total_claims: 4,
      total_charge_amount: 1200.00,
      total_paid_amount: 200.00,
      pending_claims: 1,
      denied_claims: 1,
      paid_claims: 1,
      average_days_to_payment: 12.5,
      denial_rate: 25.0,
      collection_rate: 16.7
    };

    setTimeout(() => {
      setClaims(mockClaims);
      setAnalytics(mockAnalytics);
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800 border-green-200';
      case 'submitted': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'in_process': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'denied': return 'bg-red-100 text-red-800 border-red-200';
      case 'rejected': return 'bg-red-100 text-red-800 border-red-200';
      case 'draft': return 'bg-gray-100 text-gray-800 border-gray-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid': return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'submitted': return <Clock className="h-4 w-4 text-blue-600" />;
      case 'in_process': return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'denied': return <XCircle className="h-4 w-4 text-red-600" />;
      case 'rejected': return <XCircle className="h-4 w-4 text-red-600" />;
      case 'draft': return <AlertCircle className="h-4 w-4 text-gray-600" />;
      default: return <AlertCircle className="h-4 w-4 text-gray-600" />;
    }
  };

  const filteredClaims = claims.filter(claim => {
    const matchesSearch = claim.patient_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         claim.claim_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         claim.payer_name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || claim.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <MainLayout>
      <RoleGuard resource="billing">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Healthcare Claims</h1>
              <p className="text-gray-600 mt-2">Manage insurance claims and submissions</p>
            </div>
            <Button className="mt-4 sm:mt-0">
              <Plus className="h-4 w-4 mr-2" />
              Create Claim
            </Button>
          </div>

          {/* Analytics Cards */}
          {analytics && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">Total Claims</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-blue-600">{analytics.total_claims}</div>
                  <p className="text-xs text-gray-500">All time</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">Collection Rate</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">{analytics.collection_rate.toFixed(1)}%</div>
                  <p className="text-xs text-gray-500">${analytics.total_paid_amount.toFixed(2)} collected</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">Denial Rate</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-red-600">{analytics.denial_rate.toFixed(1)}%</div>
                  <p className="text-xs text-gray-500">{analytics.denied_claims} denied</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">Avg. Payment Time</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-purple-600">{analytics.average_days_to_payment.toFixed(1)}</div>
                  <p className="text-xs text-gray-500">days</p>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Search and Filters */}
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search by patient, claim number, or payer..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <select 
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="all">All Status</option>
                  <option value="draft">Draft</option>
                  <option value="submitted">Submitted</option>
                  <option value="in_process">In Process</option>
                  <option value="paid">Paid</option>
                  <option value="denied">Denied</option>
                </select>
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  More Filters
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Claims Table */}
          <Card>
            <CardHeader>
              <CardTitle>Claims Overview</CardTitle>
              <CardDescription>
                Track and manage your healthcare insurance claims
              </CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="space-y-3">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="animate-pulse">
                      <div className="h-16 bg-gray-200 rounded mb-2"></div>
                    </div>
                  ))}
                </div>
              ) : filteredClaims.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Claim #</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Patient</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Payer</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Service Date</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Charged</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Paid</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredClaims.map((claim) => (
                        <tr key={claim.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 font-medium">{claim.claim_number}</td>
                          <td className="py-3 px-4">{claim.patient_name}</td>
                          <td className="py-3 px-4">{claim.payer_name}</td>
                          <td className="py-3 px-4">
                            {format(new Date(claim.service_date_from), 'MMM dd, yyyy')}
                          </td>
                          <td className="py-3 px-4">${claim.total_charge_amount.toFixed(2)}</td>
                          <td className="py-3 px-4">${claim.total_paid_amount.toFixed(2)}</td>
                          <td className="py-3 px-4">
                            <Badge className={`${getStatusColor(claim.status)} flex items-center gap-1`}>
                              {getStatusIcon(claim.status)}
                              {claim.status.replace('_', ' ')}
                            </Badge>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex space-x-2">
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Edit className="h-4 w-4" />
                              </Button>
                              {claim.status === 'draft' && (
                                <Button variant="ghost" size="sm">
                                  <Send className="h-4 w-4" />
                                </Button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-12">
                  <AlertCircle className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No claims found</h3>
                  <p className="text-gray-600 mb-4">Get started by creating your first healthcare claim</p>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Create Claim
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
