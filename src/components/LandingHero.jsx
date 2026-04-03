import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Zap } from 'lucide-react';

const LandingHero = () => {
  const codeSnippet = `query GetUsers {
  users {
    id
    name
    email
    posts {
      id
      title
      comments {
        id
        body
      }
    }
  }
}`;

  return (
    <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white py-20">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <span className="text-sm font-medium">THE DEVELOPER'S CHOICE</span>
              <Zap className="w-4 h-4 text-yellow-400" />
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              The API for your next big idea.
            </h1>
            
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Access mock data for GraphQL endpoints instantly. Perfect for prototyping, testing, and building your next application with realistic data relationships.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/dashboard"
                className="inline-flex items-center gap-2 bg-white text-blue-900 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-200 transform hover:scale-105 shadow-xl"
              >
                Go to Dashboard
                <ArrowRight className="w-5 h-5" />
              </Link>
              
              <button className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/20 transition-all duration-200 border border-white/20">
                <BookOpen className="w-5 h-5" />
                Read Docs
              </button>
            </div>
          </div>
          
          {/* Right Code Card */}
          <div className="relative">
            <div className="bg-gray-900 rounded-xl shadow-2xl overflow-hidden border border-gray-800">
              {/* Code Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-gray-800 border-b border-gray-700">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                <div className="flex items-center gap-2 text-xs text-blue-300">
                  <span>GraphQL</span>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span>RESPONSE TIME 12ms</span>
                  </div>
                </div>
              </div>
              
              {/* Code Content */}
              <div className="p-6">
                <pre className="text-sm text-blue-200 font-mono leading-relaxed">
                  <code>{codeSnippet}</code>
                </pre>
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-blue-500/20 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-indigo-500/20 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LandingHero;
