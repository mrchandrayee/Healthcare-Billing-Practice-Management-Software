'use client';
import { useState, useEffect } from 'react';
import { Plus, Edit, Calendar, Clock, User, Search, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import MainLayout from '@/components/Layout/MainLayout';
import { RoleGuard } from '@/components/auth/RoleGuard';
import { useForm } from 'react-hook-form';
import { format } from 'date-fns';

interface Appointment {
  id: number;
  patient_name: string;
  provider_name: string;
  appointment_date: string;
  appointment_type: string;
  status: string;
  duration_minutes: number;
}

interface AppointmentForm {
  patient_id: number;
  provider_id: number;
  appointment_date: Date;
  appointment_type: string;
  duration_minutes: number;
  notes: string;
}

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: 1,
      patient_name: 'Alice Wilson',
      provider_name: 'Dr. John Smith',
      appointment_date: new Date().toISOString(),
      appointment_type: 'Consultation',
      status: 'confirmed',
      duration_minutes: 30
    },
    {
      id: 2,
      patient_name: 'Bob Brown',
      provider_name: 'Dr. John Smith',
      appointment_date: new Date(Date.now() + 3600000).toISOString(),
      appointment_type: 'Follow-up',
      status: 'scheduled',
      duration_minutes: 15
    },
    {
      id: 3,
      patient_name: 'Carol Davis',
      provider_name: 'Jane Doe (Nurse)',
      appointment_date: new Date(Date.now() + 7200000).toISOString(),
      appointment_type: 'Check-up',
      status: 'in_progress',
      duration_minutes: 45
    }
  ]);
  const [loading, setLoading] = useState(false);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const { register, handleSubmit, reset, formState: { errors } } = useForm<AppointmentForm>();

  const onSubmit = (data: AppointmentForm) => {
    console.log('Creating appointment:', data);
    setShowAddDialog(false);
    reset();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'bg-blue-100 text-blue-800';
      case 'confirmed': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      case 'in_progress': return 'bg-purple-100 text-purple-800';
      case 'no_show': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredAppointments = appointments.filter(appointment =>
    appointment.patient_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    appointment.provider_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    appointment.appointment_type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <MainLayout>
      <RoleGuard resource="appointments">
        <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Appointments</h1>
            <p className="text-gray-600 mt-2">Manage patient appointments and scheduling</p>
          </div>
          <Button onClick={() => setShowAddDialog(true)} className="mt-4 sm:mt-0">
            <Plus className="h-4 w-4 mr-2" />
            Schedule Appointment
          </Button>
        </div>

        {/* Search and Filters */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search appointments by patient, provider, or type..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Appointments List */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="h-5 w-5 mr-2" />
              Appointments
            </CardTitle>
            <CardDescription>
              View and manage all appointments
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
              <div className="space-y-4">
                {filteredAppointments.map((appointment) => (
                  <div key={appointment.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <User className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">{appointment.patient_name}</h3>
                        <p className="text-sm text-gray-600">with {appointment.provider_name}</p>
                        <div className="flex items-center text-sm text-gray-500 mt-1">
                          <Clock className="h-4 w-4 mr-1" />
                          {format(new Date(appointment.appointment_date), 'MMM dd, yyyy HH:mm')} • {appointment.duration_minutes} min
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800">
                        {appointment.appointment_type}
                      </span>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(appointment.status)}`}>
                        {appointment.status.replace('_', ' ')}
                      </span>
                      <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {filteredAppointments.length === 0 && !loading && (
              <div className="text-center py-12">
                <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No appointments found</h3>
                <p className="text-gray-600 mb-4">
                  {searchTerm ? 'Try adjusting your search terms' : 'Get started by scheduling your first appointment'}
                </p>
                <Button onClick={() => setShowAddDialog(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Schedule Appointment
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Schedule Appointment Dialog */}
        {showAddDialog && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <CardHeader>
                <CardTitle>Schedule New Appointment</CardTitle>
                <CardDescription>
                  Create a new appointment for a patient
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Patient *</label>
                      <select
                        {...register('patient_id', { required: 'Patient is required' })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select patient</option>
                        <option value="1">Alice Wilson (P000001)</option>
                        <option value="2">Bob Brown (P000002)</option>
                        <option value="3">Carol Davis (P000003)</option>
                      </select>
                      {errors.patient_id && (
                        <p className="text-sm text-red-600 mt-1">{errors.patient_id.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Provider *</label>
                      <select
                        {...register('provider_id', { required: 'Provider is required' })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select provider</option>
                        <option value="1">Dr. John Smith</option>
                        <option value="2">Jane Doe (Nurse)</option>
                      </select>
                      {errors.provider_id && (
                        <p className="text-sm text-red-600 mt-1">{errors.provider_id.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Date & Time *</label>
                      <Input
                        {...register('appointment_date', { required: 'Date and time is required' })}
                        type="datetime-local"
                        className={errors.appointment_date ? 'border-red-500' : ''}
                      />
                      {errors.appointment_date && (
                        <p className="text-sm text-red-600 mt-1">{errors.appointment_date.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Appointment Type *</label>
                      <select
                        {...register('appointment_type', { required: 'Appointment type is required' })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select type</option>
                        <option value="consultation">Consultation</option>
                        <option value="follow_up">Follow-up</option>
                        <option value="checkup">Check-up</option>
                        <option value="procedure">Procedure</option>
                        <option value="emergency">Emergency</option>
                      </select>
                      {errors.appointment_type && (
                        <p className="text-sm text-red-600 mt-1">{errors.appointment_type.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Duration (minutes)</label>
                    <Input
                      {...register('duration_minutes')}
                      type="number"
                      defaultValue={30}
                      placeholder="30"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Notes</label>
                    <textarea
                      {...register('notes')}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Additional notes..."
                    />
                  </div>

                  <div className="flex justify-end space-x-2 pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setShowAddDialog(false);
                        reset();
                      }}
                    >
                      Cancel
                    </Button>
                    <Button type="submit">
                      Schedule Appointment
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        )}
        </div>
      </RoleGuard>
    </MainLayout>
  );
}