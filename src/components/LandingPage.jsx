import { useNavigate } from 'react-router-dom';
import {
  Bell,
  User as UserIcon,
  Plus,
  Database,
  Globe,
  Code2,
  Zap,
  GitBranch,
} from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/dashboard');
  };

  return (
    <div className="bg-page">
      {/* Header - width: 1280, height: 72 */}
      <header className="w-full max-w-frame mx-auto h-[72px] flex items-center justify-between px-4 sm:px-8 sticky top-0 z-10 bg-[#F7F9FBCC] shadow-[0px_12px_40px_0px_rgba(42,52,57,0.06)] backdrop-blur-[24px]">
        <div className="flex items-center gap-2">
          <Zap className="w-6 h-6 text-brand" />
          <span className="text-xl font-bold text-gray-900">GraphQLZero</span>
        </div>
        <nav className="hidden lg:flex items-center gap-6">
          <a href="#docs" className="text-muted hover:text-brand transition-colors">Docs</a>
          <a href="#schema" className="text-muted hover:text-brand transition-colors">Schema</a>
          <a href="#examples" className="text-muted hover:text-brand transition-colors">Examples</a>
          <a href="#playground" className="text-muted hover:text-brand transition-colors">Playground</a>
        </nav>
        <button 
          onClick={handleGetStarted}
          className="hidden lg:flex items-center justify-center px-4 py-2 bg-brand text-white rounded-lg hover:bg-brand-hover transition-colors font-medium"
        >
          Go to Dashboard
        </button>
        <div className="flex lg:hidden items-center gap-4">
          <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Bell className="w-5 h-5 text-gray-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
            <UserIcon className="w-4 h-4 text-gray-600" />
          </div>
        </div>
      </header>

      {/* Hero Section - width: 1280, height: 693.5, max-width: 1280px, padding: 128px 32px */}
      <section className="w-full max-w-frame mx-auto px-4 sm:px-8 pt-16 sm:pt-[128px] pb-16 sm:pb-[128px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="text-blue-400 text-sm font-semibold mb-2">THE DEVELOPER'S CHOICE</div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-ink leading-tight">
              The API for your
              <br />
              <span className="text-brand">next big idea.</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted leading-relaxed">
              Access mock data for users, posts, comments, albums,
              photos, and todos through a powerful GraphQL endpoint.
              Zero setup, infinite scale.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={handleGetStarted}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-brand text-white rounded-lg hover:bg-brand-hover transition-colors font-medium"
              >
                Go to Dashboard
              </button>
              <button className="flex items-center justify-center gap-2 px-6 py-3 border border-line text-ink rounded-lg hover:bg-white/80 transition-colors font-medium">
                Read Docs
              </button>
            </div>
          </div>
          
          {/* Right Content - Code Preview */}
          <div className="relative w-full max-w-[576px] min-h-[320px] sm:min-h-[380px] lg:h-[437px] mx-auto lg:mx-0 bg-surface rounded-[32px] border border-line p-6 sm:p-8 shadow-card flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              <pre className="text-sm text-gray-800 font-mono">
                <code>{`query {
  user(id: 1) {
    name
    email
    posts {
      data {
        title
      }
    }
  }
}`}</code>
              </pre>
            </div>
            <div className="absolute bottom-8 right-8 flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full text-gray-700 text-xs font-medium">
              <Zap className="w-4 h-4 text-brand" />
              RESPONSE TIME
            </div>
          </div>
        </div>
      </section>

      {/* Engineered for Curated Growth Section */}
      <section className="w-full max-w-[1216px] mx-auto px-4 sm:px-8 min-h-[104px] flex items-start justify-start gap-4 mb-8">
        <div className="text-left">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-ink">
            Engineered for Curated Growth.
          </h2>
          <p className="text-lg sm:text-xl text-muted max-w-4xl mt-2">
            Skip the backend boilerplate and start building your frontend with real relationships and low latency.
          </p>
        </div>
      </section>

      {/* Features Section - width: 1280, height: 890.5, max-width: 1280px, padding: 32px, gap: 64px */}
      <section className="w-full max-w-[1280px] mx-auto px-4 sm:px-8 pt-[96px] pb-[192px]">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6 w-full max-w-[1216px] mx-auto min-h-0 md:min-h-[722px]">
          {/* Interconnected Data (Relational) - spans 4 columns */}
          <div className="md:col-span-4 bg-surface rounded-3xl p-8 flex flex-col justify-between border border-line shadow-card">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center text-2xl">
                <GitBranch className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900">Interconnected Data (Relational)</h3>
            </div>
            <p className="text-gray-600 mb-6">Our schema isn't just flat lists. Explore deep relationships between users, posts, and comments to build complex nested UIs instantly.</p>
            <div className="w-full h-48 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400">
              <span className="text-sm">Relational Data Diagram</span>
            </div>
          </div>

          {/* 6 Real-time Entities - spans 2 columns */}
          <div className="md:col-span-2 bg-surface rounded-3xl p-8 flex flex-col justify-between border border-line shadow-card">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center text-2xl">
                <Database className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">6 Real-time Entities</h3>
            </div>
            <p className="text-gray-600 mb-6">Access multiple data types with real relationships. Users, posts, comments, and more - all connected and queryable.</p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>Users & Posts</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Comments & Todos</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span>Albums & Photos</span>
              </div>
            </div>
          </div>

          {/* Developer-First Tooling - spans 3 columns */}
          <div className="md:col-span-3 bg-black rounded-3xl p-8 flex flex-col justify-between text-white">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-green-500 text-white rounded-xl flex items-center justify-center text-2xl">
                <Code2 className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-semibold text-white">Developer-First Tooling</h3>
            </div>
            <p className="text-gray-300 mb-6">Integrated GraphQL playground, comprehensive type definitions, and auto-generated documentation for every endpoint.</p>
            <div className="bg-gray-900 rounded-xl p-4 border border-gray-800">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              </div>
              <pre className="text-xs text-gray-400 font-mono">
                <code>{`query GetUsers {
  users {
    id
    name
    email
  }
}`}</code>
              </pre>
            </div>
          </div>

          {/* Global Edge Network - spans 3 columns */}
          <div className="md:col-span-3 bg-black rounded-3xl p-8 flex flex-col justify-between text-white">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-orange-500 text-white rounded-xl flex items-center justify-center text-2xl">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-semibold text-white">Global Edge Network</h3>
            </div>
            <p className="text-gray-300 mb-6">Powered by a globally distributed infrastructure. Get sub-50ms response times from anywhere in the world, guaranteed.</p>
            <div className="flex items-center justify-center">
              <div className="relative">
                <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center">
                  <Globe className="w-12 h-12 text-orange-600" />
                </div>
                <div className="absolute -top-2 -right-2 w-4 h-4 bg-green-500 rounded-full animate-pulse"></div>
                <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-green-500 rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Code Preview Section - width: 1216, height: 725, background: white */}
      <section className="w-full max-w-[1216px] mx-auto px-4 sm:px-8 min-h-[400px] md:min-h-[725px] bg-surface rounded-[32px] md:rounded-[48px] p-6 md:p-8 mb-16 border border-line shadow-card">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center h-full">
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-gray-900">Code it in seconds</h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Our intuitive API and comprehensive documentation make it easy to get started. Write less code, deliver more value.
            </p>
            <button 
              onClick={handleGetStarted}
              className="flex items-center gap-2 px-6 py-3 bg-brand text-white rounded-lg hover:bg-brand-hover transition-colors font-medium"
            >
              <Code2 className="w-5 h-5" />
              Get Started
            </button>
          </div>
          <div className="relative bg-gray-900 rounded-xl p-6 shadow-lg h-full">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            </div>
            <pre className="text-sm text-gray-300 font-mono">
              <code>{`query {
  user(id: 1) {
    name
    email
    posts {
      data {
        title
      }
    }
  }
}`}</code>
            </pre>
            <div className="absolute bottom-8 right-8 flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full text-gray-700 text-xs font-medium">
              <Zap className="w-4 h-4 text-brand" />
              RESPONSE TIME
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - width: 896, height: 532, max-width: 896px, padding: 192px 32px 96px */}
      <section className="w-full max-w-[896px] mx-auto px-4 sm:px-8 pt-24 sm:pt-[192px] pb-16 sm:pb-[96px] mb-16">
        <div className="bg-surface rounded-2xl p-8 sm:p-12 text-center min-h-[320px] sm:min-h-[400px] flex flex-col justify-center gap-6 border border-line shadow-card">
          <h2 className="text-4xl font-bold text-gray-900">Ready to build?</h2>
          <p className="text-xl text-gray-600">
            Join thousands of developers using GraphQL Zero to build amazing applications.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={handleGetStarted}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-brand text-white rounded-lg hover:bg-brand-hover transition-colors font-medium"
            >
              <Plus className="w-5 h-5" />
              Go to Dashboard
            </button>
            <button className="flex items-center justify-center gap-2 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium">
              Explore Playground
            </button>
          </div>
        </div>
      </section>

      {/* Quick Links Section */}
 

      {/* Footer - width: 1280, height: 213.25, background: #F0F4F7 */}
      <footer className="w-full max-w-frame mx-auto min-h-[213px] px-4 sm:px-8 py-12 bg-page border-t border-line">
        <div className="flex flex-col lg:flex-row justify-between items-center h-full">
          <div className="flex items-center gap-2 mb-4 lg:mb-0">
            <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">G</span>
            </div>
            <h3 className="text-lg font-bold text-gray-900">GraphQL Zero</h3>
          </div>
          <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-600">
            <a href="#" className="hover:text-gray-900 transition-colors">Documentation</a>
            <a href="#" className="hover:text-gray-900 transition-colors">API Reference</a>
            <a href="#" className="hover:text-gray-900 transition-colors">Examples</a>
            <a href="#" className="hover:text-gray-900 transition-colors">GitHub</a>
            <a href="#" className="hover:text-gray-900 transition-colors">Support</a>
          </div>
          <div className="text-sm text-gray-500">
            © 2024 GraphQL Zero. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
