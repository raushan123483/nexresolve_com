import React from 'react';
import { Link } from 'react-router-dom';

const features = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
    ),
    title: 'Submit Complaints',
    desc: 'Easily submit and categorize complaints with priority levels.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: 'Real-time Tracking',
    desc: 'Track every complaint from submission to resolution.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    title: 'Admin Dashboard',
    desc: 'Comprehensive tools for admins to manage and resolve complaints.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Secure & Reliable',
    desc: 'JWT authentication with role-based access control.',
  },
];

const Home = () => (
  <div className="min-h-screen bg-white">
    {/* Navbar */}
    <nav className="border-b border-gray-100 px-4 lg:px-8">
      <div className="max-w-6xl mx-auto flex items-center justify-between h-14">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 bg-brand-600 rounded-lg flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <span className="font-bold text-gray-900">NexResolve</span>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
            Sign In
          </Link>
          <Link to="/register" className="btn-primary text-xs px-3 py-1.5">
            Get Started
          </Link>
        </div>
      </div>
    </nav>

    {/* Hero */}
    <section className="max-w-6xl mx-auto px-4 lg:px-8 py-20 lg:py-28 text-center">
      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-50 text-brand-700 text-xs font-medium rounded-full border border-brand-100 mb-6">
        <span className="w-1.5 h-1.5 bg-brand-500 rounded-full" />
        Complaint Management Platform
      </span>
      <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight mb-5">
        Resolve Issues.<br />
        <span className="text-brand-600">Build Trust.</span>
      </h1>
      <p className="text-base text-gray-500 max-w-xl mx-auto mb-8 leading-relaxed">
        NexResolve is a modern platform that centralizes complaint tracking and resolution,
        giving users visibility and giving teams the tools to respond efficiently.
      </p>
      <div className="flex items-center justify-center gap-3">
        <Link to="/register" className="btn-primary px-5 py-2.5">
          Start for Free
        </Link>
        <Link to="/login" className="btn-secondary px-5 py-2.5">
          Sign In
        </Link>
      </div>
    </section>

    {/* Features */}
    <section className="bg-gray-50 border-y border-gray-100 py-16">
      <div className="max-w-6xl mx-auto px-4 lg:px-8">
        <p className="section-label text-center mb-10">Features</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <div key={i} className="card p-5">
              <div className="w-9 h-9 rounded-lg bg-brand-50 text-brand-600 border border-brand-100 flex items-center justify-center mb-3">
                {f.icon}
              </div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">{f.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="max-w-6xl mx-auto px-4 lg:px-8 py-20 text-center">
      <h2 className="text-2xl font-bold text-gray-900 mb-3">Ready to get started?</h2>
      <p className="text-sm text-gray-500 mb-6">Create an account and start submitting complaints in minutes.</p>
      <Link to="/register" className="btn-primary px-6 py-2.5">
        Create Free Account
      </Link>
    </section>

    {/* Footer */}
    <footer className="border-t border-gray-100 py-6">
      <p className="text-center text-xs text-gray-400">
        © {new Date().getFullYear()} NexResolve. All rights reserved.
      </p>
    </footer>
  </div>
);

export default Home;