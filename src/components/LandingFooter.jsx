import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, Code, MessageCircle, Users, Share2 } from 'lucide-react';

const LandingFooter = () => {
  return (
    <footer className="bg-black text-white py-16">
      <div className="container mx-auto px-6">
        {/* CTA Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to build?
          </h2>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Join thousands of developers using GraphQL Zero to prototype, test, and build amazing applications with realistic data.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/dashboard"
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-200 transform hover:scale-105"
            >
              Go to Dashboard
              <ArrowRight className="w-5 h-5" />
            </Link>
            
            <button className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-200">
              <Play className="w-5 h-5" />
              Explore Playground
            </button>
          </div>
        </div>

        {/* Links Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Play className="w-4 h-4 text-white" />
              </div>
              <h3 className="text-xl font-bold">GraphQL Zero</h3>
            </div>
            <p className="text-gray-400">
              The modern GraphQL API for rapid development and prototyping.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#playground" className="hover:text-white transition-colors">Playground</a></li>
              <li><a href="#docs" className="hover:text-white transition-colors">Documentation</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#tutorials" className="hover:text-white transition-colors">Tutorials</a></li>
              <li><a href="#examples" className="hover:text-white transition-colors">Examples</a></li>
              <li><a href="#blog" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="#support" className="hover:text-white transition-colors">Support</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Community</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#github" className="hover:text-white transition-colors">GitHub</a></li>
              <li><a href="#discord" className="hover:text-white transition-colors">Discord</a></li>
              <li><a href="#twitter" className="hover:text-white transition-colors">Twitter</a></li>
              <li><a href="#stackoverflow" className="hover:text-white transition-colors">Stack Overflow</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400">
              <p>&copy; 2024 GraphQL Zero. All rights reserved.</p>
            </div>
            
            <div className="flex items-center gap-6">
              <a href="#github" className="text-gray-400 hover:text-white transition-colors">
                <Code className="w-5 h-5" />
              </a>
              <a href="#twitter" className="text-gray-400 hover:text-white transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="#linkedin" className="text-gray-400 hover:text-white transition-colors">
                <Users className="w-5 h-5" />
              </a>
              <a href="#facebook" className="text-gray-400 hover:text-white transition-colors">
                <Share2 className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default LandingFooter;
