'use client';
import { Settings, Building, Clock, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import MainLayout from '@/components/Layout/MainLayout';
import { RoleGuard } from '@/components/auth/RoleGuard';

export default function SettingsPage() {
  return (
    <MainLayout>
      <RoleGuard resource="settings">
        <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-600 mt-2">Manage your practice configuration and preferences</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Practice Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Building className="h-5 w-5 mr-2" />
                Practice Information
              </CardTitle>
              <CardDescription>
                Update your practice details and contact information
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Practice Name</label>
                <Input defaultValue="Healthcare Practice" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Address</label>
                <textarea
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter practice address"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Phone</label>
                <Input placeholder="(555) 123-4567" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <Input type="email" placeholder="contact@practice.com" />
              </div>
              <Button className="w-full">Save Changes</Button>
            </CardContent>
          </Card>

          {/* System Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Settings className="h-5 w-5 mr-2" />
                System Settings
              </CardTitle>
              <CardDescription>
                Configure system defaults and operational settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Default Appointment Duration (minutes)</label>
                <Input type="number" defaultValue={30} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Business Hours Start</label>
                <Input type="time" defaultValue="09:00" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Business Hours End</label>
                <Input type="time" defaultValue="17:00" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Time Zone</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Eastern Time (ET)</option>
                  <option>Central Time (CT)</option>
                  <option>Mountain Time (MT)</option>
                  <option>Pacific Time (PT)</option>
                </select>
              </div>
              <Button className="w-full">Save Settings</Button>
            </CardContent>
          </Card>
        </div>

        {/* Billing Settings */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center">
              <CreditCard className="h-5 w-5 mr-2" />
              Billing & Insurance Settings
            </CardTitle>
            <CardDescription>
              Configure billing preferences and payment settings
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium mb-1">Tax Rate (%)</label>
                <Input type="number" defaultValue={8.5} step="0.1" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Payment Terms (days)</label>
                <Input type="number" defaultValue={30} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Late Fee (%)</label>
                <Input type="number" defaultValue={1.5} step="0.1" />
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="text-lg font-medium mb-4">Payment Methods</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" defaultChecked />
                    Cash
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" defaultChecked />
                    Credit Card
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" defaultChecked />
                    Debit Card
                  </label>
                </div>
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" defaultChecked />
                    Check
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" defaultChecked />
                    Insurance
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    Bank Transfer
                  </label>
                </div>
              </div>
            </div>

            <Button className="mt-6">Save Billing Settings</Button>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Clock className="h-5 w-5 mr-2" />
              Notification Settings
            </CardTitle>
            <CardDescription>
              Configure appointment reminders and system notifications
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium mb-3">Email Notifications</h3>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" defaultChecked />
                    Appointment confirmations
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" defaultChecked />
                    Appointment reminders (24 hours)
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    Payment reminders
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    System updates
                  </label>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-3">SMS Notifications</h3>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" defaultChecked />
                    Appointment reminders
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    Appointment changes
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    Payment confirmations
                  </label>
                </div>
              </div>
            </div>

            <Button className="mt-6">Save Notification Settings</Button>
          </CardContent>
        </Card>
        </div>
      </RoleGuard>
    </MainLayout>
  );
}