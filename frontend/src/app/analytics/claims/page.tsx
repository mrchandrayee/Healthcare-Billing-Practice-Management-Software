'use client';
import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, DollarSign, AlertTriangle, Clock, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import MainLayout from '@/components/Layout/MainLayout';
import { RoleGuard } from '@/components/auth/RoleGuard';

interface AnalyticsData {
  totalClaims: number;
  totalChargeAmount: number;
  totalPaidAmount: number;
  pendingClaims: number;
  deniedClaims: number;
  paidClaims: number;
  averageDaysToPayment: number;
  denialRate: number;
  collectionRate: number;
  monthlyTrends: Array<{
    month: string;
    claims: number;
    charged: number;
    paid: number;
  }>;
  topDenialReasons: Array<{
    reason: string;
    count: number;
    percentage: number;
  }>;
  payerPerformance: Array<{
    payer: string;
    claims: number;
    approvalRate: number;
    avgPaymentDays: number;
  }>;
}

export default function ClaimsAnalyticsPage() {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  // Mock data for demonstration
  useEffect(() => {
    const mockAnalytics: AnalyticsData = {
      totalClaims: 1247,
      totalChargeAmount: 487650.00,
      totalPaidAmount: 423890.50,
      pendingClaims: 156,
      deniedClaims: 89,
      paidClaims: 1002,
      averageDaysToPayment: 18.5,
      denialRate: 7.1,
      collectionRate: 86.9,
      monthlyTrends: [
        { month: 'Jan', claims: 145, charged: 58200, paid: 52380 },
        { month: 'Feb', claims: 132, charged: 53680, paid: 48012 },
        { month: 'Mar', claims: 158, charged: 64720, paid: 56487 },
        { month: 'Apr', claims: 167, charged: 68450, paid: 59123 },
        { month: 'May', claims: 143, charged: 59380, paid: 51642 },
        { month: 'Jun', claims: 189, charged: 78940, paid: 68521 },
      ],
      topDenialReasons: [
        { reason: 'Authorization required', count: 23, percentage: 25.8 },
        { reason: 'Incorrect procedure code', count: 18, percentage: 20.2 },
        { reason: 'Non-covered service', count: 15, percentage: 16.9 },
        { reason: 'Patient not eligible', count: 12, percentage: 13.5 },
        { reason: 'Duplicate claim', count: 8, percentage: 9.0 },
        { reason: 'Other', count: 13, percentage: 14.6 },
      ],
      payerPerformance: [
        { payer: 'Blue Cross Blue Shield', claims: 324, approvalRate: 94.8, avgPaymentDays: 16.2 },
        { payer: 'Aetna', claims: 289, approvalRate: 91.3, avgPaymentDays: 22.1 },
        { payer: 'Medicare', claims: 267, approvalRate: 96.7, avgPaymentDays: 14.8 },
        { payer: 'United Healthcare', claims: 198, approvalRate: 89.4, avgPaymentDays: 19.5 },
        { payer: 'Medicaid', claims: 169, approvalRate: 88.8, avgPaymentDays: 28.3 },
      ]
    };

    setTimeout(() => {
      setAnalytics(mockAnalytics);
      setLoading(false);
    }, 1000);
  }, [selectedPeriod]);

  if (loading || !analytics) {
    return (
      <MainLayout>
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 rounded w-1/3"></div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-32 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <RoleGuard resource="billing">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Claims Analytics</h1>
              <p className="text-gray-600 mt-2">Performance insights and revenue cycle analytics</p>
            </div>
            <select 
              className="mt-4 sm:mt-0 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
            >
              <option value="week">Last 7 days</option>
              <option value="month">Last 30 days</option>
              <option value="quarter">Last 3 months</option>
              <option value="year">Last 12 months</option>
            </select>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                  <DollarSign className="h-4 w-4 mr-2" />
                  Collection Rate
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{analytics.collectionRate.toFixed(1)}%</div>
                <div className="flex items-center text-sm text-gray-500 mt-1">
                  <TrendingUp className="h-4 w-4 mr-1 text-green-500" />
                  +2.3% from last month
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  ${analytics.totalPaidAmount.toLocaleString()} collected
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                  <AlertTriangle className="h-4 w-4 mr-2" />
                  Denial Rate
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{analytics.denialRate.toFixed(1)}%</div>
                <div className="flex items-center text-sm text-gray-500 mt-1">
                  <TrendingDown className="h-4 w-4 mr-1 text-green-500" />
                  -0.8% from last month
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {analytics.deniedClaims} claims denied
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                  <Clock className="h-4 w-4 mr-2" />
                  Avg. Payment Time
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{analytics.averageDaysToPayment.toFixed(1)}</div>
                <div className="flex items-center text-sm text-gray-500 mt-1">
                  <TrendingDown className="h-4 w-4 mr-1 text-green-500" />
                  -1.2 days improved
                </div>
                <p className="text-xs text-gray-500 mt-1">days to payment</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Total Claims
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-600">{analytics.totalClaims.toLocaleString()}</div>
                <div className="flex items-center text-sm text-gray-500 mt-1">
                  <TrendingUp className="h-4 w-4 mr-1 text-green-500" />
                  +12.5% growth
                </div>
                <p className="text-xs text-gray-500 mt-1">this period</p>
              </CardContent>
            </Card>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Monthly Trends */}
            <Card>
              <CardHeader>
                <CardTitle>Monthly Performance Trends</CardTitle>
                <CardDescription>Claims volume and revenue over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analytics.monthlyTrends.map((trend, index) => {
                    const collectionRate = (trend.paid / trend.charged * 100);
                    return (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                        <div className="flex-1">
                          <p className="font-medium">{trend.month}</p>
                          <p className="text-sm text-gray-600">{trend.claims} claims</p>
                        </div>
                        <div className="flex-1 text-center">
                          <p className="text-sm font-medium">${trend.charged.toLocaleString()}</p>
                          <p className="text-xs text-gray-500">charged</p>
                        </div>
                        <div className="flex-1 text-center">
                          <p className="text-sm font-medium text-green-600">${trend.paid.toLocaleString()}</p>
                          <p className="text-xs text-gray-500">collected</p>
                        </div>
                        <div className="flex-1 text-right">
                          <p className="text-sm font-medium">{collectionRate.toFixed(1)}%</p>
                          <p className="text-xs text-gray-500">rate</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Top Denial Reasons */}
            <Card>
              <CardHeader>
                <CardTitle>Top Denial Reasons</CardTitle>
                <CardDescription>Most common reasons for claim denials</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {analytics.topDenialReasons.map((reason, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{reason.reason}</p>
                        <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                          <div 
                            className="bg-red-500 h-2 rounded-full" 
                            style={{ width: `${reason.percentage}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="ml-4 text-right">
                        <p className="text-sm font-medium">{reason.count}</p>
                        <p className="text-xs text-gray-500">{reason.percentage.toFixed(1)}%</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Payer Performance */}
          <Card>
            <CardHeader>
              <CardTitle>Payer Performance Analysis</CardTitle>
              <CardDescription>Approval rates and payment times by insurance payer</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Payer</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Claims</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Approval Rate</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Avg. Payment Days</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">Performance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {analytics.payerPerformance.map((payer, index) => (
                      <tr key={index} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-4 font-medium">{payer.payer}</td>
                        <td className="py-3 px-4">{payer.claims}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center">
                            <span className={`text-sm font-medium ${
                              payer.approvalRate >= 95 ? 'text-green-600' :
                              payer.approvalRate >= 90 ? 'text-yellow-600' : 'text-red-600'
                            }`}>
                              {payer.approvalRate.toFixed(1)}%
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`text-sm ${
                            payer.avgPaymentDays <= 20 ? 'text-green-600' :
                            payer.avgPaymentDays <= 25 ? 'text-yellow-600' : 'text-red-600'
                          }`}>
                            {payer.avgPaymentDays.toFixed(1)} days
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-1">
                            {payer.approvalRate >= 95 && payer.avgPaymentDays <= 20 && (
                              <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded">Excellent</span>
                            )}
                            {payer.approvalRate >= 90 && payer.avgPaymentDays <= 25 && payer.approvalRate < 95 && (
                              <span className="px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded">Good</span>
                            )}
                            {(payer.approvalRate < 90 || payer.avgPaymentDays > 25) && (
                              <span className="px-2 py-1 text-xs bg-red-100 text-red-800 rounded">Needs Attention</span>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </RoleGuard>
    </MainLayout>
  );
}
