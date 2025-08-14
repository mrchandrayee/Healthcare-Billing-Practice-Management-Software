'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../contexts/AuthContext';
import {
  Activity,
  Users,
  Calendar,
  CreditCard,
  BarChart3,
  Shield,
  ArrowRight,
  CheckCircle,
  Star,
  Play,
  Award,
  TrendingUp,
  Clock,
  Globe,
  Zap,
  Heart,
  Stethoscope,
  FileText,
  UserCheck,
  Settings,
  Brain,
  Smartphone,
  Lock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import MainLayout from '@/components/Layout/MainLayout';

const features = [
  {
    icon: Users,
    title: 'Patient Management',
    description: 'Complete patient records with medical history, demographics, and insurance information management.',
    color: 'bg-blue-100',
    iconColor: 'text-blue-600'
  },
  {
    icon: Calendar,
    title: 'Appointment Scheduling',
    description: 'Efficient scheduling system with conflict detection, automated reminders, and calendar integration.',
    color: 'bg-green-100',
    iconColor: 'text-green-600'
  },
  {
    icon: CreditCard,
    title: 'Billing & Invoicing',
    description: 'Comprehensive billing system with insurance claims, payment tracking, and financial reporting.',
    color: 'bg-purple-100',
    iconColor: 'text-purple-600'
  },
  {
    icon: BarChart3,
    title: 'Reports & Analytics',
    description: 'Detailed reporting and analytics for practice insights, performance metrics, and data visualization.',
    color: 'bg-orange-100',
    iconColor: 'text-orange-600'
  },
  {
    icon: Shield,
    title: 'Security & Compliance',
    description: 'HIPAA-compliant security with role-based access control and data encryption.',
    color: 'bg-red-100',
    iconColor: 'text-red-600'
  },
  {
    icon: Settings,
    title: 'Practice Settings',
    description: 'Customizable practice configuration, user management, and system preferences.',
    color: 'bg-gray-100',
    iconColor: 'text-gray-600'
  }
];

const stats = [
  { number: '1000+', label: 'Healthcare Practices', icon: Stethoscope },
  { number: '50K+', label: 'Patients Managed', icon: Heart },
  { number: '99.9%', label: 'System Uptime', icon: Shield },
  { number: '24/7', label: 'Support Available', icon: Clock }
];

const roleFeatures = [
  {
    role: 'Administrators',
    icon: UserCheck,
    features: ['Complete system access', 'User management', 'Practice settings', 'Financial reports'],
    color: 'bg-red-50 border-red-200',
    iconColor: 'text-red-600'
  },
  {
    role: 'Doctors',
    icon: Stethoscope,
    features: ['Patient records', 'Medical history', 'Appointment management', 'Treatment notes'],
    color: 'bg-blue-50 border-blue-200',
    iconColor: 'text-blue-600'
  },
  {
    role: 'Nurses',
    icon: Heart,
    features: ['Patient care', 'Appointment assistance', 'Medical records', 'Treatment support'],
    color: 'bg-green-50 border-green-200',
    iconColor: 'text-green-600'
  },
  {
    role: 'Receptionists',
    icon: Calendar,
    features: ['Appointment scheduling', 'Patient registration', 'Phone management', 'Check-in process'],
    color: 'bg-purple-50 border-purple-200',
    iconColor: 'text-purple-600'
  },
  {
    role: 'Billing Staff',
    icon: CreditCard,
    features: ['Invoice management', 'Payment processing', 'Insurance claims', 'Financial tracking'],
    color: 'bg-yellow-50 border-yellow-200',
    iconColor: 'text-yellow-600'
  }
];

const testimonials = [
  {
    name: 'Dr. Sarah Johnson',
    role: 'Chief Medical Officer',
    company: 'Metropolitan Health Center',
    content: 'This platform has revolutionized our practice management. Patient satisfaction increased by 40% and our operational efficiency improved dramatically.',
    rating: 5,
    avatar: '👩‍⚕️'
  },
  {
    name: 'Michael Chen',
    role: 'Practice Administrator',
    company: 'Wellness Medical Group',
    content: 'The automated billing and scheduling features saved us 20+ hours per week. The ROI was evident within the first month.',
    rating: 5,
    avatar: '👨‍💼'
  },
  {
    name: 'Dr. Emily Rodriguez',
    role: 'Family Physician',
    company: 'Community Care Clinic',
    content: 'Exceptional user experience with powerful analytics. The patient management system is intuitive and comprehensive.',
    rating: 5,
    avatar: '👩‍⚕️'
  }
];

export default function Home() {
  const { user, loading, isAuthenticated } = useAuth();
  const router = useRouter();
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    if (!loading && isAuthenticated && user) {
      router.push('/dashboard');
    }
  }, [user, loading, isAuthenticated, router]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
            <Activity className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 h-6 w-6 text-blue-600" />
          </div>
          <p className="text-gray-600 font-medium">Initializing Healthcare Platform...</p>
        </div>
      </div>
    );
  }

  if (isAuthenticated && user) {
    return null; // Will redirect to dashboard
  }

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <div className="p-4 bg-blue-600 rounded-2xl shadow-lg">
                <Activity className="h-12 w-12 text-white" />
              </div>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Practice Management
              <span className="text-blue-600"> System</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Streamline your healthcare practice with our comprehensive management system.
              Manage patients, appointments, billing, and more in one integrated platform.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button
                size="lg"
                className="px-8 py-4 text-lg font-semibold"
                onClick={() => router.push('/login')}
              >
                Access System
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="px-8 py-4 text-lg font-semibold"
              >
                View Demo
                <Play className="ml-2 h-5 w-5" />
              </Button>
            </div>

            {/* Demo Credentials */}
            <Card className="max-w-2xl mx-auto bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg">Demo Access Credentials</CardTitle>
                <CardDescription>Use these credentials to explore the system</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="font-medium">Admin:</span>
                      <span className="text-gray-600">admin@practice.com / admin123</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Doctor:</span>
                      <span className="text-gray-600">doctor@practice.com / doctor123</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="font-medium">Nurse:</span>
                      <span className="text-gray-600">nurse@practice.com / nurse123</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Receptionist:</span>
                      <span className="text-gray-600">receptionist@practice.com / reception123</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white border-b">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="flex justify-center mb-4">
                    <div className="p-3 bg-blue-100 rounded-full group-hover:bg-blue-200 transition-colors">
                      <Icon className="h-8 w-8 text-blue-600" />
                    </div>
                  </div>
                  <div className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Complete Practice Management Solution
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to manage your healthcare practice efficiently and effectively.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="flex items-center mb-4">
                      <div className={`p-3 ${feature.color} rounded-lg mr-4`}>
                        <Icon className={`h-6 w-6 ${feature.iconColor}`} />
                      </div>
                      <CardTitle className="text-lg">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Role-Based Access Section */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Role-Based Access Control
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Secure, role-specific access ensures each team member has the right tools and permissions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {roleFeatures.map((role, index) => {
              const Icon = role.icon;
              return (
                <Card key={index} className={`${role.color} border-2 hover:shadow-md transition-shadow`}>
                  <CardHeader className="text-center pb-4">
                    <div className="flex justify-center mb-3">
                      <div className="p-3 bg-white rounded-full">
                        <Icon className={`h-6 w-6 ${role.iconColor}`} />
                      </div>
                    </div>
                    <CardTitle className="text-lg">{role.role}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {role.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm">
                          <CheckCircle className="h-4 w-4 text-green-600 mr-2 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-gradient-to-r from-blue-900 to-indigo-900 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex justify-center mb-4">
              <div className="p-2 bg-white/10 rounded-full">
                <Award className="h-6 w-6 text-white" />
              </div>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Trusted by Healthcare Professionals
            </h2>
            <p className="text-xl text-blue-200 max-w-2xl mx-auto">
              Join thousands of healthcare providers who have transformed their practice with our platform.
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <Card className="bg-white/10 backdrop-blur-lg border-white/20 text-white">
              <CardContent className="p-8 lg:p-12">
                <div className="text-center">
                  <div className="flex justify-center mb-6">
                    {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                      <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                    ))}
                  </div>

                  <blockquote className="text-xl lg:text-2xl font-medium mb-8 leading-relaxed">
                    "{testimonials[currentTestimonial].content}"
                  </blockquote>

                  <div className="flex items-center justify-center">
                    <div className="text-4xl mr-4">{testimonials[currentTestimonial].avatar}</div>
                    <div className="text-left">
                      <div className="font-bold text-lg">{testimonials[currentTestimonial].name}</div>
                      <div className="text-blue-200">{testimonials[currentTestimonial].role}</div>
                      <div className="text-blue-300 text-sm">{testimonials[currentTestimonial].company}</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Testimonial Indicators */}
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all ${index === currentTestimonial ? 'bg-white' : 'bg-white/30'
                    }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-cyan-500 to-blue-600">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <div className="flex justify-center mb-6">
              <div className="p-3 bg-white/20 rounded-full">
                <Globe className="h-8 w-8 text-white" />
              </div>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Ready to Revolutionize Your Practice?
            </h2>
            <p className="text-xl lg:text-2xl mb-10 text-cyan-100 max-w-3xl mx-auto">
              Join the healthcare revolution. Start your free trial today and experience
              the future of practice management.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button
                size="lg"
                className="bg-white text-blue-600 hover:bg-blue-50 font-bold px-10 py-4 text-lg group"
                onClick={() => router.push('/login')}
              >
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm font-bold px-10 py-4 text-lg"
              >
                Schedule Demo
              </Button>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-8 text-cyan-100">
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 mr-2" />
                <span>30-day free trial</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 mr-2" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 mr-2" />
                <span>Cancel anytime</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}