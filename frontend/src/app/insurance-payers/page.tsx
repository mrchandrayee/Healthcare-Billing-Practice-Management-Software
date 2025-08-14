'use client';
import { useState, useEffect } from 'react';
import { Plus, Search, Filter, Edit, Trash2, Building, Phone, Mail, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import MainLayout from '@/components/Layout/MainLayout';
import { RoleGuard } from '@/components/auth/RoleGuard';

interface InsurancePayer {
  id: number;
  payer_id: string;
  name: string;
  payer_type: string;
  address?: string;
  contact_phone?: string;
  contact_email?: string;
  electronic_payer_id?: string;
  is_active: boolean;
  accepts_electronic_claims: boolean;
  created_at: string;
}

export default function InsurancePayersPage() {
  const [payers, setPayers] = useState<InsurancePayer[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [payerTypeFilter, setPayerTypeFilter] = useState<string>('all');

  // Mock data for demonstration
  useEffect(() => {
    const mockPayers: InsurancePayer[] = [
      {
        id: 1,
        payer_id: 'BCBS001',
        name: 'Blue Cross Blue Shield',
        payer_type: 'commercial',
        address: '123 Insurance Ave, Chicago, IL 60601',
        contact_phone: '1-800-555-0001',
        contact_email: 'claims@bcbs.com',
        electronic_payer_id: '12345',
        is_active: true,
        accepts_electronic_claims: true,
        created_at: '2024-01-01T10:00:00Z'
      },
      {
        id: 2,
        payer_id: 'AETNA001',
        name: 'Aetna Health Insurance',
        payer_type: 'commercial',
        address: '456 Healthcare Blvd, Hartford, CT 06103',
        contact_phone: '1-800-555-0002',
        contact_email: 'provider@aetna.com',
        electronic_payer_id: '23456',
        is_active: true,
        accepts_electronic_claims: true,
        created_at: '2024-01-01T10:00:00Z'
      },
      {
        id: 3,
        payer_id: 'MEDICARE',
        name: 'Medicare',
        payer_type: 'medicare',
        address: '789 Federal Way, Baltimore, MD 21244',
        contact_phone: '1-800-MEDICARE',
        contact_email: 'medicare@cms.gov',
        electronic_payer_id: 'MEDICARE',
        is_active: true,
        accepts_electronic_claims: true,
        created_at: '2024-01-01T10:00:00Z'
      },
      {
        id: 4,
        payer_id: 'MEDICAID',
        name: 'State Medicaid Program',
        payer_type: 'medicaid',
        address: '321 State Capitol, Sacramento, CA 95814',
        contact_phone: '1-800-555-0004',
        contact_email: 'claims@medicaid.state.gov',
        electronic_payer_id: 'MEDICAID_CA',
        is_active: true,
        accepts_electronic_claims: true,
        created_at: '2024-01-01T10:00:00Z'
      },
      {
        id: 5,
        payer_id: 'UHC001',
        name: 'United Healthcare',
        payer_type: 'commercial',
        address: '555 United Way, Minneapolis, MN 55343',
        contact_phone: '1-800-555-0005',
        contact_email: 'provider@uhc.com',
        electronic_payer_id: '34567',
        is_active: true,
        accepts_electronic_claims: true,
        created_at: '2024-01-01T10:00:00Z'
      }
    ];

    setTimeout(() => {
      setPayers(mockPayers);
      setLoading(false);
    }, 1000);
  }, []);

  const getPayerTypeColor = (payerType: string) => {
    switch (payerType) {
      case 'commercial': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'medicare': return 'bg-green-100 text-green-800 border-green-200';
      case 'medicaid': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'workers_comp': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'auto': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPayerTypeLabel = (payerType: string) => {
    switch (payerType) {
      case 'commercial': return 'Commercial';
      case 'medicare': return 'Medicare';
      case 'medicaid': return 'Medicaid';
      case 'workers_comp': return 'Workers Comp';
      case 'auto': return 'Auto Insurance';
      default: return payerType;
    }
  };

  const filteredPayers = payers.filter(payer => {
    const matchesSearch = payer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payer.payer_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (payer.electronic_payer_id && payer.electronic_payer_id.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesType = payerTypeFilter === 'all' || payer.payer_type === payerTypeFilter;
    return matchesSearch && matchesType;
  });

  const payerTypeCounts = payers.reduce((acc, payer) => {
    acc[payer.payer_type] = (acc[payer.payer_type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const electronicPayersCount = payers.filter(p => p.accepts_electronic_claims).length;

  return (
    <MainLayout>
      <RoleGuard resource="billing">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Insurance Payers</h1>
              <p className="text-gray-600 mt-2">Manage insurance companies and payer information</p>
            </div>
            <Button className="mt-4 sm:mt-0">
              <Plus className="h-4 w-4 mr-2" />
              Add Payer
            </Button>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Total Payers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900">{payers.length}</div>
                <p className="text-xs text-gray-500">Active payers</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Electronic Claims</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{electronicPayersCount}</div>
                <p className="text-xs text-gray-500">EDI enabled</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Commercial</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{payerTypeCounts.commercial || 0}</div>
                <p className="text-xs text-gray-500">Private insurance</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Government</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-600">
                  {(payerTypeCounts.medicare || 0) + (payerTypeCounts.medicaid || 0)}
                </div>
                <p className="text-xs text-gray-500">Medicare & Medicaid</p>
              </CardContent>
            </Card>
          </div>

          {/* Search and Filters */}
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search by payer name, ID, or electronic ID..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <select 
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={payerTypeFilter}
                  onChange={(e) => setPayerTypeFilter(e.target.value)}
                >
                  <option value="all">All Types</option>
                  <option value="commercial">Commercial</option>
                  <option value="medicare">Medicare</option>
                  <option value="medicaid">Medicaid</option>
                  <option value="workers_comp">Workers Comp</option>
                  <option value="auto">Auto Insurance</option>
                </select>
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  Advanced Filters
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Payers Table */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Building className="h-5 w-5 mr-2" />
                Insurance Payers Directory
              </CardTitle>
              <CardDescription>
                Comprehensive list of insurance companies and payer configurations
              </CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="space-y-3">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="animate-pulse">
                      <div className="h-20 bg-gray-200 rounded mb-2"></div>
                    </div>
                  ))}
                </div>
              ) : filteredPayers.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Payer Info</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Type</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Contact</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Electronic ID</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredPayers.map((payer) => (
                        <tr key={payer.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4">
                            <div>
                              <p className="font-medium text-gray-900">{payer.name}</p>
                              <p className="text-sm text-gray-600 font-mono">ID: {payer.payer_id}</p>
                              {payer.address && (
                                <p className="text-xs text-gray-500 mt-1">{payer.address}</p>
                              )}
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <Badge className={getPayerTypeColor(payer.payer_type)}>
                              {getPayerTypeLabel(payer.payer_type)}
                            </Badge>
                          </td>
                          <td className="py-3 px-4">
                            <div className="space-y-1">
                              {payer.contact_phone && (
                                <div className="flex items-center text-xs text-gray-600">
                                  <Phone className="h-3 w-3 mr-1" />
                                  {payer.contact_phone}
                                </div>
                              )}
                              {payer.contact_email && (
                                <div className="flex items-center text-xs text-gray-600">
                                  <Mail className="h-3 w-3 mr-1" />
                                  {payer.contact_email}
                                </div>
                              )}
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <span className="font-mono text-sm">{payer.electronic_payer_id || 'N/A'}</span>
                              {payer.accepts_electronic_claims && (
                                <Badge className="bg-green-100 text-green-800 text-xs">
                                  <Globe className="h-3 w-3 mr-1" />
                                  EDI
                                </Badge>
                              )}
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <Badge className={payer.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                              {payer.is_active ? 'Active' : 'Inactive'}
                            </Badge>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex space-x-2">
                              <Button variant="ghost" size="sm">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" className="text-red-600">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-12">
                  <Building className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No payers found</h3>
                  <p className="text-gray-600 mb-4">Start by adding insurance payers to your system</p>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Payer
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
