'use client';

import { Shield, Lock, Settings, Eye, CheckCircle, Users, BookOpen, Award, ChevronRight, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Shield className="h-8 w-8 text-primary-600" />
              <span className="text-2xl font-bold text-slate-900">ExamGuard</span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-slate-600 hover:text-primary-600 transition">Features</a>
              <a href="#solutions" className="text-slate-600 hover:text-primary-600 transition">Solutions</a>
              <a href="#pricing" className="text-slate-600 hover:text-primary-600 transition">Pricing</a>
              <a href="#contact" className="text-slate-600 hover:text-primary-600 transition">Contact</a>
              <button className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition">
                Get Started
              </button>
            </div>

            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-4 space-y-3">
              <a href="#features" className="block text-slate-600 hover:text-primary-600">Features</a>
              <a href="#solutions" className="block text-slate-600 hover:text-primary-600">Solutions</a>
              <a href="#pricing" className="block text-slate-600 hover:text-primary-600">Pricing</a>
              <a href="#contact" className="block text-slate-600 hover:text-primary-600">Contact</a>
              <button className="w-full px-6 py-2 bg-primary-600 text-white rounded-lg">
                Get Started
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 bg-primary-50 rounded-full text-primary-700 text-sm font-medium mb-6">
                <Award className="h-4 w-4 mr-2" />
                Trusted by 500+ Universities Worldwide
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
                Secure Online Testing for the Modern Era
              </h1>
              <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                Advanced anti-cheating technology, micro-level customization, and real-world edge case handling. Built for universities that demand excellence.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-4 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition font-medium text-lg flex items-center justify-center">
                  Start Free Trial
                  <ChevronRight className="ml-2 h-5 w-5" />
                </button>
                <button className="px-8 py-4 border-2 border-slate-300 text-slate-700 rounded-lg hover:border-primary-600 hover:text-primary-600 transition font-medium text-lg">
                  Watch Demo
                </button>
              </div>
              <div className="mt-8 flex items-center space-x-6 text-sm text-slate-600">
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  No credit card required
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  Setup in minutes
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl shadow-2xl p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24"></div>
                <div className="relative bg-white rounded-lg p-6 shadow-xl">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    </div>
                    <Eye className="h-5 w-5 text-primary-600" />
                  </div>
                  <div className="space-y-3">
                    <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                    <div className="h-4 bg-slate-200 rounded w-full"></div>
                    <div className="h-4 bg-slate-200 rounded w-5/6"></div>
                    <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start">
                      <Shield className="h-5 w-5 text-green-600 mr-3 mt-0.5" />
                      <div>
                        <div className="text-sm font-medium text-green-800">Secure Session Active</div>
                        <div className="text-xs text-green-600 mt-1">AI monitoring enabled</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Built for Academic Excellence
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Comprehensive features designed to handle every testing scenario with precision and reliability
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 bg-slate-50 rounded-xl hover:shadow-lg transition">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                <Lock className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Advanced Anti-Cheating</h3>
              <p className="text-slate-600 mb-4">
                AI-powered proctoring, browser lockdown, face recognition, and real-time behavior analysis to ensure test integrity.
              </p>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  Multi-device detection
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  Screen sharing prevention
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  Tab switching alerts
                </li>
              </ul>
            </div>

            <div className="p-8 bg-slate-50 rounded-xl hover:shadow-lg transition">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                <Settings className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Micro-Level Customization</h3>
              <p className="text-slate-600 mb-4">
                Personalize every aspect of each test at the individual student level with granular controls and accommodations.
              </p>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  Per-student time extensions
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  Custom question pools
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  Accessibility features
                </li>
              </ul>
            </div>

            <div className="p-8 bg-slate-50 rounded-xl hover:shadow-lg transition">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Real-World Edge Cases</h3>
              <p className="text-slate-600 mb-4">
                Handles network failures, power outages, browser crashes, and unexpected scenarios without data loss.
              </p>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  Auto-save every 10 seconds
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  Offline mode support
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  Session recovery
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section id="solutions" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Trusted by Leading Institutions
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              From small colleges to major universities, ExamGuard adapts to your needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <Users className="h-10 w-10 text-primary-600 mb-4" />
              <h3 className="text-2xl font-semibold text-slate-900 mb-3">Universities & Colleges</h3>
              <p className="text-slate-600 mb-6">
                Scale from hundreds to hundreds of thousands of students with enterprise-grade infrastructure and 99.9% uptime SLA.
              </p>
              <ul className="space-y-3 text-slate-700">
                <li className="flex items-start">
                  <ChevronRight className="h-5 w-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                  LMS integration (Canvas, Blackboard, Moodle)
                </li>
                <li className="flex items-start">
                  <ChevronRight className="h-5 w-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                  SSO and SAML authentication
                </li>
                <li className="flex items-start">
                  <ChevronRight className="h-5 w-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                  FERPA & GDPR compliant
                </li>
                <li className="flex items-start">
                  <ChevronRight className="h-5 w-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                  Dedicated support team
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm">
              <BookOpen className="h-10 w-10 text-primary-600 mb-4" />
              <h3 className="text-2xl font-semibold text-slate-900 mb-3">Professional Certifications</h3>
              <p className="text-slate-600 mb-6">
                Deliver high-stakes exams with confidence using industry-leading security and validation protocols.
              </p>
              <ul className="space-y-3 text-slate-700">
                <li className="flex items-start">
                  <ChevronRight className="h-5 w-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                  Remote proctoring with live monitoring
                </li>
                <li className="flex items-start">
                  <ChevronRight className="h-5 w-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                  Identity verification (ID + biometrics)
                </li>
                <li className="flex items-start">
                  <ChevronRight className="h-5 w-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                  Detailed audit trails
                </li>
                <li className="flex items-start">
                  <ChevronRight className="h-5 w-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                  Secure result delivery
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold mb-2">500+</div>
              <div className="text-primary-100">Universities</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">10M+</div>
              <div className="text-primary-100">Tests Delivered</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">99.9%</div>
              <div className="text-primary-100">Uptime SLA</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">24/7</div>
              <div className="text-primary-100">Expert Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Transparent Pricing
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Choose the plan that fits your institution's size and needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="border-2 border-slate-200 rounded-xl p-8 hover:border-primary-600 transition">
              <div className="text-lg font-semibold text-slate-900 mb-2">Starter</div>
              <div className="text-4xl font-bold text-slate-900 mb-1">$299</div>
              <div className="text-slate-600 mb-6">per month</div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start text-slate-700">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  Up to 1,000 tests/month
                </li>
                <li className="flex items-start text-slate-700">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  Basic proctoring
                </li>
                <li className="flex items-start text-slate-700">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  Email support
                </li>
                <li className="flex items-start text-slate-700">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  LMS integration
                </li>
              </ul>
              <button className="w-full py-3 border-2 border-slate-300 text-slate-700 rounded-lg hover:border-primary-600 hover:text-primary-600 transition font-medium">
                Start Trial
              </button>
            </div>

            <div className="border-2 border-primary-600 rounded-xl p-8 relative shadow-lg">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                Most Popular
              </div>
              <div className="text-lg font-semibold text-slate-900 mb-2">Professional</div>
              <div className="text-4xl font-bold text-slate-900 mb-1">$799</div>
              <div className="text-slate-600 mb-6">per month</div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start text-slate-700">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  Up to 10,000 tests/month
                </li>
                <li className="flex items-start text-slate-700">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  Advanced AI proctoring
                </li>
                <li className="flex items-start text-slate-700">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  Priority support
                </li>
                <li className="flex items-start text-slate-700">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  Custom branding
                </li>
                <li className="flex items-start text-slate-700">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  Analytics dashboard
                </li>
              </ul>
              <button className="w-full py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition font-medium">
                Start Trial
              </button>
            </div>

            <div className="border-2 border-slate-200 rounded-xl p-8 hover:border-primary-600 transition">
              <div className="text-lg font-semibold text-slate-900 mb-2">Enterprise</div>
              <div className="text-4xl font-bold text-slate-900 mb-1">Custom</div>
              <div className="text-slate-600 mb-6">contact us</div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start text-slate-700">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  Unlimited tests
                </li>
                <li className="flex items-start text-slate-700">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  Live proctoring option
                </li>
                <li className="flex items-start text-slate-700">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  24/7 phone support
                </li>
                <li className="flex items-start text-slate-700">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  Dedicated account manager
                </li>
                <li className="flex items-start text-slate-700">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  Custom development
                </li>
              </ul>
              <button className="w-full py-3 border-2 border-slate-300 text-slate-700 rounded-lg hover:border-primary-600 hover:text-primary-600 transition font-medium">
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Transform Your Testing Experience?
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Join hundreds of institutions delivering secure, reliable, and fair online assessments
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition font-medium text-lg">
              Start Free 30-Day Trial
            </button>
            <button className="px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white hover:text-slate-900 transition font-medium text-lg">
              Schedule a Demo
            </button>
          </div>
          <p className="mt-6 text-slate-400 text-sm">
            No credit card required • Setup in under 5 minutes • Cancel anytime
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Shield className="h-6 w-6 text-primary-600" />
                <span className="text-xl font-bold text-white">ExamGuard</span>
              </div>
              <p className="text-slate-400 text-sm">
                Secure online testing solutions for modern educational institutions.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-primary-400">Features</a></li>
                <li><a href="#" className="hover:text-primary-400">Pricing</a></li>
                <li><a href="#" className="hover:text-primary-400">Security</a></li>
                <li><a href="#" className="hover:text-primary-400">Integrations</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-primary-400">About</a></li>
                <li><a href="#" className="hover:text-primary-400">Customers</a></li>
                <li><a href="#" className="hover:text-primary-400">Careers</a></li>
                <li><a href="#" className="hover:text-primary-400">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-primary-400">Documentation</a></li>
                <li><a href="#" className="hover:text-primary-400">Help Center</a></li>
                <li><a href="#" className="hover:text-primary-400">Blog</a></li>
                <li><a href="#" className="hover:text-primary-400">Status</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-slate-400 text-sm">
            <p>&copy; 2025 ExamGuard. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
