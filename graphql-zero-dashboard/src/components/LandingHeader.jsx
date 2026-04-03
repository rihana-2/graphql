import React from 'react';
import { Link } from 'react-router-dom';
import { Code2, Play, ExternalLink } from 'lucide-react';

const LandingHeader = () => {
  return (
    <header className="bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <Code2 className="w-5 h-5 text-blue-900" />
            </div>
            <span className="text-xl font-bold">GraphQL Zero</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-blue-100 hover:text-white transition-colors">Features</a>
            <a href="#docs" className="text-blue-100 hover:text-white transition-colors">Documentation</a>
            <a href="#playground" className="text-blue-100 hover:text-white transition-colors">Playground</a>
            <a href="#pricing" className="text-blue-100 hover:text-white transition-colors">Pricing</a>
          </nav>

          <div className="flex items-center gap-4">
            <Link 
              to="/dashboard" 
              className="bg-white text-blue-900 px-6 py-2 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Go to Dashboard
            </Link>
            <button className="text-blue-100 hover:text-white transition-colors">
              <ExternalLink className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default LandingHeader;
