'use client';
import { useState } from 'react';
import { 
  Users, 
  Calendar, 
  CreditCard, 
  DollarSign, 
  Activity,
  Clock,
  AlertCircle
} from 'lucide-react';
import { DashboardLayout } from '../../layouts/dashboard/layout';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/hms/card';
import { Button } from '../../components/hms/button';
import { StatsCard } from '../../components/hms/stats-card';
import { useAuth } from '../../contexts/AuthContext';
import { useRoleAccess } from '../../hooks/useRoleAccess';
import { format } from 'date-fns';

interface DashboardStats {
  todays_appointments: number;
  total_patients: number;
  pending_invoices: number;
  monthly_revenue: number;
  total_claims: number;
  pending_claims: number;
  denied_claims: number;
  collection_rate: number;
}

interface RecentAppointment {
  id: number;
  patient_name: string;
  appointment_date: string;
  status: string;
  appointment_type: string;
}

export default function DashboardPage() {
  const { user } = useAuth();
  const { userRole, hasPermission } = useRoleAccess();
  const [stats, setStats] = useState<DashboardStats>({
    todays_appointments: 8,
    total_patients: 245,
    pending_invoices: 12,
    monthly_revenue: 15420.50,
    total_claims: 127,
    pending_claims: 23,
    denied_claims: 8,
    collection_rate: 86.7
  });
  const [recentAppointments, setRecentAppointments] = useState<RecentAppointment[]>([
    {
      id: 1,
      patient_name: "Alice Wilson",
      appointment_date: new Date().toISOString(),
      status: "confirmed",
      appointment_type: "Consultation"
    },
    {
      id: 2,
      patient_name: "Bob Brown",
      appointment_date: new Date(Date.now() + 3600000).toISOString(),
      status: "scheduled",
      appointment_type: "Follow-up"
    },
    {
      id: 3,
      patient_name: "Carol Davis",
      appointment_date: new Date(Date.now() + 7200000).toISOString(),
      status: "in_progress",
      appointment_type: "Check-up"
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'text-primary-dark bg-primary-lighter';
      case 'confirmed': return 'text-success-dark bg-success-lighter';
      case 'completed': return 'text-grey-600 bg-grey-100';
      case 'cancelled': return 'text-error-dark bg-error-lighter';
      case 'in_progress': return 'text-secondary-dark bg-secondary-lighter';
      case 'no_show': return 'text-warning-dark bg-warning-lighter';
      default: return 'text-grey-600 bg-grey-100';
    }
  };

  const getRoleSpecificWelcome = () => {
    switch (userRole) {
      case 'admin':
        return 'Welcome back, Administrator! Here\'s your practice overview.';
      case 'doctor':
        return 'Welcome back, Doctor! Here are your patients and appointments.';
      case 'nurse':
        return 'Welcome back! Here\'s your patient care overview.';
      case 'receptionist':
        return 'Welcome back! Here\'s today\'s appointment schedule.';
      case 'billing':
        return 'Welcome back! Here\'s your billing and payment overview.';
      default:
        return 'Welcome back! Here\'s what\'s happening at your practice today.';
    }
  };

  const getRoleSpecificQuickActions = () => {
    const actions = [];
    
    if (hasPermission('canEditPatients')) {
      actions.push(
        <Button key="add-patient" variant="outlined" className="w-full justify-start">
          <Users className="h-4 w-4 mr-2" />
          Add New Patient
        </Button>
      );
    }
    
    if (hasPermission('canEditAppointments')) {
      actions.push(
        <Button key="schedule-appointment" variant="outlined" className="w-full justify-start">
          <Calendar className="h-4 w-4 mr-2" />
          Schedule Appointment
        </Button>
      );
    }
    
    if (hasPermission('canEditBilling')) {
      actions.push(
        <Button key="create-invoice" variant="outlined" className="w-full justify-start">
          <CreditCard className="h-4 w-4 mr-2" />
          Create Invoice
        </Button>
      );
    }
    
    if (hasPermission('canViewReports')) {
      actions.push(
        <Button key="view-reports" variant="outlined" className="w-full justify-start">
          <Activity className="h-4 w-4 mr-2" />
          View Reports
        </Button>
      );
    }

    return actions;
  };

  return (
    <DashboardLayout>
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-h2 text-grey-800 mb-2">
          Welcome back, {user?.first_name || 'User'}!
        </h1>
        <p className="text-body1 text-grey-600 mb-4">
          {getRoleSpecificWelcome()}
        </p>
        <div className="flex items-center">
          <span className="text-body2 text-grey-500">Role: </span>
          <span className="ml-2 px-3 py-1 bg-primary-lighter text-primary-dark text-caption font-medium rounded-full capitalize">
            {userRole}
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {hasPermission('canViewAppointments') && (
          <StatsCard
            title="Today's Appointments"
            value={stats.todays_appointments}
            icon={<Calendar className="w-6 h-6" />}
            color="primary"
            trend="up"
            trendValue="+5%"
          />
        )}
        {hasPermission('canViewPatients') && (
          <StatsCard
            title="Total Patients"
            value={stats.total_patients}
            icon={<Users className="w-6 h-6" />}
            color="success"
            trend="up"
            trendValue="+12%"
          />
        )}
        {hasPermission('canViewBilling') && (
          <StatsCard
            title="Pending Invoices"
            value={stats.pending_invoices}
            icon={<CreditCard className="w-6 h-6" />}
            color="warning"
          />
        )}
        {hasPermission('canViewBilling') && (
          <StatsCard
            title="Monthly Revenue"
            value={`$${stats.monthly_revenue.toLocaleString()}`}
            icon={<DollarSign className="w-6 h-6" />}
            color="info"
            trend="up"
            trendValue="+8%"
          />
        )}
      </div>

      {/* Healthcare Claims Stats - Only for billing and admin roles */}
      {hasPermission('canViewClaims') && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Healthcare Claims Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatsCard
              title="Total Claims"
              value={stats.total_claims}
              icon={<Activity className="w-6 h-6" />}
              color="primary"
              trend="up"
              trendValue="+15%"
            />
            <StatsCard
              title="Pending Claims"
              value={stats.pending_claims}
              icon={<Clock className="w-6 h-6" />}
              color="warning"
            />
            <StatsCard
              title="Denied Claims"
              value={stats.denied_claims}
              icon={<AlertCircle className="w-6 h-6" />}
              color="error"
              trend="down"
              trendValue="-8%"
            />
            <StatsCard
              title="Collection Rate"
              value={`${stats.collection_rate}%`}
              icon={<DollarSign className="w-6 h-6" />}
              color="success"
              trend="up"
              trendValue="+3.2%"
            />
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Appointments */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Clock className="h-5 w-5 mr-2 text-primary-main" />
                Recent Appointments
              </CardTitle>
              <p className="text-body2 text-grey-600 mt-1">
                Latest appointments in your practice
              </p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentAppointments.map((appointment) => (
                  <div key={appointment.id} className="flex items-center justify-between p-4 border border-grey-200 rounded-lg hover:bg-grey-50 transition-colors">
                    <div className="flex-1">
                      <p className="text-subtitle1 text-grey-800">
                        {appointment.patient_name}
                      </p>
                      <p className="text-body2 text-grey-600">
                        {appointment.appointment_type} • {format(new Date(appointment.appointment_date), 'MMM dd, yyyy HH:mm')}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-caption font-medium ${getStatusColor(appointment.status)}`}>
                      {appointment.status.replace('_', ' ')}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions & Alerts */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <p className="text-body2 text-grey-600 mt-1">
                Available actions for your role
              </p>
            </CardHeader>
            <CardContent className="space-y-3">
              {getRoleSpecificQuickActions()}
              {getRoleSpecificQuickActions().length === 0 && (
                <p className="text-grey-500 text-body2 text-center py-4">
                  No quick actions available for your role.
                </p>
              )}
            </CardContent>
          </Card>

          {/* System Alerts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertCircle className="h-5 w-5 mr-2 text-warning-main" />
                System Alerts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-start space-x-3 p-3 bg-warning-lighter border border-warning-light rounded-lg">
                  <AlertCircle className="h-4 w-4 text-warning-main mt-0.5" />
                  <div className="flex-1">
                    <p className="text-body2 font-medium text-warning-dark">
                      Backup Reminder
                    </p>
                    <p className="text-caption text-warning-dark">
                      Last backup was 3 days ago
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 p-3 bg-primary-lighter border border-primary-light rounded-lg">
                  <Activity className="h-4 w-4 text-primary-main mt-0.5" />
                  <div className="flex-1">
                    <p className="text-body2 font-medium text-primary-dark">
                      System Update
                    </p>
                    <p className="text-caption text-primary-dark">
                      New features available
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}