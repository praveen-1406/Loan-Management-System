import Link from "next/link";
import { Shield, Zap, CheckCircle } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Navbar */}
      <nav className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
        <div className="text-2xl font-extrabold text-blue-600 tracking-tight">LMS Finance</div>
        <div className="space-x-2 sm:space-x-4">
          <Link href="/login" className="text-gray-600 font-semibold hover:text-blue-600 transition-colors px-3 py-2">
            Login
          </Link>
          <Link href="/signup" className="bg-blue-600 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-sm hidden sm:inline-block">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6 pt-24 pb-32 text-center">
        <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm">
          🚀 The #1 Loan Management Platform
        </div>
        <h1 className="text-5xl sm:text-7xl font-extrabold text-gray-900 tracking-tight mb-8">
          The Future of <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Loan Management</span>
        </h1>
        <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
          Apply for loans in minutes with our automated Business Rule Engine. Experience fast approvals, transparent terms, and seamless fund disbursement.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link href="/signup" className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
            Apply for a Loan
          </Link>
          <Link href="/login" className="bg-white text-gray-800 border border-gray-200 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all shadow-sm hover:shadow hover:-translate-y-1">
            Access Dashboard
          </Link>
        </div>
      </main>

      {/* Features Section */}
      <section className="bg-white py-24 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="text-center p-6 rounded-2xl hover:bg-gray-50 transition-colors">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
              <Zap className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Instant Eligibility</h3>
            <p className="text-gray-600 leading-relaxed">Our automated Business Rule Engine checks your eligibility the exact moment you apply. Zero waiting, instant feedback.</p>
          </div>
          
          <div className="text-center p-6 rounded-2xl hover:bg-gray-50 transition-colors">
            <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
              <Shield className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Secure & Transparent</h3>
            <p className="text-gray-600 leading-relaxed">Bank-grade security protects your sensitive data, and transparent simple interest terms mean no hidden fees ever.</p>
          </div>
          
          <div className="text-center p-6 rounded-2xl hover:bg-gray-50 transition-colors">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
              <CheckCircle className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Same-Day Disbursement</h3>
            <p className="text-gray-600 leading-relaxed">Once your loan is sanctioned, our dedicated operations team ensures your funds hit your account immediately.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
