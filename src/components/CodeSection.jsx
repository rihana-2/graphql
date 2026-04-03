import React from 'react';
import { CheckCircle, Code2 } from 'lucide-react';

const CodeSection = () => {
  const codeSnippet = `query GetUserWithPosts($id: ID!) {
  user(id: $id) {
    id
    name
    email
    posts {
      id
      title
      body
      comments {
        id
        name
        email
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
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Code it in seconds.
            </h2>
            
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Our GraphQL API provides instant access to realistic mock data with complex relationships. Build and test your applications without backend setup.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
                <span className="text-lg text-blue-200">Type-Safe schemas with auto-generated documentation</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
                <span className="text-lg text-blue-200">Real-time data relationships and nested queries</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
                <span className="text-lg text-blue-200">Sub-50ms response times globally</span>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm text-blue-300">Live API Status</span>
              </div>
              <div className="text-sm text-blue-300">•</div>
              <div className="text-sm text-blue-300">99.9% Uptime</div>
              <div className="text-sm text-blue-300">•</div>
              <div className="text-sm text-blue-300">Global CDN</div>
            </div>
          </div>
          
          {/* Right Code Card */}
          <div className="relative">
            <div className="bg-gray-900 rounded-xl shadow-2xl overflow-hidden border border-gray-800">
              {/* Code Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-gray-800 border-b border-gray-700">
                <div className="flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-blue-400" />
                  <span className="text-sm font-medium text-blue-300">GraphQL Query</span>
                </div>
                <div className="flex items-center gap-2">
                  <button className="text-xs bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition-colors">
                    Run Query
                  </button>
                </div>
              </div>
              
              {/* Code Content */}
              <div className="p-6">
                <pre className="text-sm text-blue-200 font-mono leading-relaxed">
                  <code>{codeSnippet}</code>
                </pre>
              </div>
              
              {/* Response Preview */}
              <div className="border-t border-gray-700">
                <div className="px-4 py-2 bg-gray-900">
                  <span className="text-xs font-medium text-blue-300">Response Preview</span>
                </div>
                <div className="p-4 text-xs text-blue-400 font-mono">
                  {`{
  "data": {
    "user": {
      "id": "1",
      "name": "Leanne Graham",
      "email": "Sincere@april.biz",
      "posts": [...]
    }
  }
}`}
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CodeSection;
