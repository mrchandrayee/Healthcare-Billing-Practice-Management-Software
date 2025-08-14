'use client';
import { useState, useEffect } from 'react';
import { Plus, Search, Filter, Edit, Trash2, Code, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import MainLayout from '@/components/Layout/MainLayout';
import { RoleGuard } from '@/components/auth/RoleGuard';

interface MedicalCode {
  id: number;
  code: string;
  code_type: string;
  description: string;
  category: string;
  is_active: boolean;
  effective_date: string;
  termination_date?: string;
  created_at: string;
}

export default function MedicalCodesPage() {
  const [codes, setCodes] = useState<MedicalCode[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [codeTypeFilter, setCodeTypeFilter] = useState<string>('all');

  // Mock data for demonstration
  useEffect(() => {
    const mockCodes: MedicalCode[] = [
      {
        id: 1,
        code: '99213',
        code_type: 'cpt',
        description: 'Office or other outpatient visit for evaluation and management',
        category: 'Evaluation and Management',
        is_active: true,
        effective_date: '2024-01-01',
        created_at: '2024-01-01T10:00:00Z'
      },
      {
        id: 2,
        code: 'Z00.00',
        code_type: 'icd10',
        description: 'Encounter for general adult medical examination without abnormal findings',
        category: 'Factors influencing health status',
        is_active: true,
        effective_date: '2024-01-01',
        created_at: '2024-01-01T10:00:00Z'
      },
      {
        id: 3,
        code: '36415',
        code_type: 'cpt',
        description: 'Collection of venous blood by venipuncture',
        category: 'Medicine Procedures',
        is_active: true,
        effective_date: '2024-01-01',
        created_at: '2024-01-01T10:00:00Z'
      },
      {
        id: 4,
        code: 'I10',
        code_type: 'icd10',
        description: 'Essential (primary) hypertension',
        category: 'Diseases of the circulatory system',
        is_active: true,
        effective_date: '2024-01-01',
        created_at: '2024-01-01T10:00:00Z'
      },
      {
        id: 5,
        code: 'G0463',
        code_type: 'hcpcs',
        description: 'Hospital outpatient clinic visit for assessment and management',
        category: 'Procedures/Professional Services',
        is_active: true,
        effective_date: '2024-01-01',
        created_at: '2024-01-01T10:00:00Z'
      }
    ];

    setTimeout(() => {
      setCodes(mockCodes);
      setLoading(false);
    }, 1000);
  }, []);

  const getCodeTypeColor = (codeType: string) => {
    switch (codeType) {
      case 'cpt': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'icd10': return 'bg-green-100 text-green-800 border-green-200';
      case 'hcpcs': return 'bg-purple-100 text-purple-800 border-purple-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getCodeTypeLabel = (codeType: string) => {
    switch (codeType) {
      case 'cpt': return 'CPT';
      case 'icd10': return 'ICD-10';
      case 'hcpcs': return 'HCPCS';
      default: return codeType.toUpperCase();
    }
  };

  const filteredCodes = codes.filter(code => {
    const matchesSearch = code.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         code.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         code.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = codeTypeFilter === 'all' || code.code_type === codeTypeFilter;
    return matchesSearch && matchesType;
  });

  const codeTypeCounts = codes.reduce((acc, code) => {
    acc[code.code_type] = (acc[code.code_type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <MainLayout>
      <RoleGuard resource="billing">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Medical Codes</h1>
              <p className="text-gray-600 mt-2">Manage CPT, ICD-10, and HCPCS codes</p>
            </div>
            <Button className="mt-4 sm:mt-0">
              <Plus className="h-4 w-4 mr-2" />
              Add Code
            </Button>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Total Codes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900">{codes.length}</div>
                <p className="text-xs text-gray-500">Active codes</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">CPT Codes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{codeTypeCounts.cpt || 0}</div>
                <p className="text-xs text-gray-500">Procedure codes</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">ICD-10 Codes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{codeTypeCounts.icd10 || 0}</div>
                <p className="text-xs text-gray-500">Diagnosis codes</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">HCPCS Codes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-600">{codeTypeCounts.hcpcs || 0}</div>
                <p className="text-xs text-gray-500">Healthcare codes</p>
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
                    placeholder="Search by code, description, or category..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <select 
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={codeTypeFilter}
                  onChange={(e) => setCodeTypeFilter(e.target.value)}
                >
                  <option value="all">All Types</option>
                  <option value="cpt">CPT</option>
                  <option value="icd10">ICD-10</option>
                  <option value="hcpcs">HCPCS</option>
                </select>
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  Advanced Filters
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Codes Table */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Code className="h-5 w-5 mr-2" />
                Medical Codes Library
              </CardTitle>
              <CardDescription>
                Comprehensive database of medical procedure and diagnosis codes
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
              ) : filteredCodes.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Code</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Type</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Description</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Category</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-600">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredCodes.map((code) => (
                        <tr key={code.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 font-mono font-medium">{code.code}</td>
                          <td className="py-3 px-4">
                            <Badge className={getCodeTypeColor(code.code_type)}>
                              {getCodeTypeLabel(code.code_type)}
                            </Badge>
                          </td>
                          <td className="py-3 px-4">
                            <div className="max-w-md">
                              <p className="text-sm text-gray-900 line-clamp-2">{code.description}</p>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-600">{code.category}</td>
                          <td className="py-3 px-4">
                            <Badge className={code.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                              {code.is_active ? 'Active' : 'Inactive'}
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
                  <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No codes found</h3>
                  <p className="text-gray-600 mb-4">Start by adding medical codes to your library</p>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Code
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
