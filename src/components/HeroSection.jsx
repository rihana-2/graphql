import React from 'react';
import { 
  Database, 
  Globe, 
  Code2, 
  Sparkles,
  Users,
  FileText,
  MessageSquare,
  CheckSquare,
  Image,
  Network
} from 'lucide-react';

const HeroSection = () => {
  return (
    <div 
      className="bg-gray-50 flex items-center justify-center"
      style={{
        width: '1280px',
        height: '1178.5px',
        paddingTop: '96px',
        paddingBottom: '192px',
        opacity: 1,
        transform: 'rotate(0deg)',
        margin: '0 auto'
      }}
    >
      <div className="w-full max-w-6xl px-8">
        {/* Hero Title Section */}
        <div className="mb-12">
          <h1 className="text-7xl font-bold text-gray-900 mb-4 leading-tight font-sans">
            Engineered for Curated Growth.
          </h1>
          <p className="text-2xl text-gray-600 leading-relaxed max-w-3xl font-sans">
            Skip the backend boilerplate and start building your frontend with real relationships and low latency.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-2 gap-10">
          {/* Top Left Card - Interconnected Data */}
          <div className="bg-white rounded-3xl p-10 shadow-2xl hover:shadow-3xl transition-shadow duration-300">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-8">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6 font-sans">
              Interconnected Data (Relational)
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed mb-8 font-sans">
              Our schema isn't just flat lists. Explore deep relationships between users, posts, and comments to build complex nested UIs instantly.
            </p>
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl h-40 flex items-center justify-center border-2 border-blue-100">
              <div className="text-blue-600 text-lg font-medium">Relationship Diagram</div>
            </div>
          </div>

          {/* Top Right Card - 6 Real-time Entities */}
          <div className="bg-white rounded-3xl p-10 shadow-2xl hover:shadow-3xl transition-shadow duration-300">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-8">
              <Database className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-8 font-sans">
              6 Real-time Entities
            </h3>
            <div className="space-y-6">
              <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-2xl">
                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <span className="text-gray-800 font-semibold text-lg font-sans">Users & Posts</span>
              </div>
              <div className="flex items-center gap-4 p-4 bg-green-50 rounded-2xl">
                <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-white" />
                </div>
                <span className="text-gray-800 font-semibold text-lg font-sans">Comments & Todos</span>
              </div>
              <div className="flex items-center gap-4 p-4 bg-purple-50 rounded-2xl">
                <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center">
                  <Image className="w-6 h-6 text-white" />
                </div>
                <span className="text-gray-800 font-semibold text-lg font-sans">Albums & Photos</span>
              </div>
            </div>
          </div>

          {/* Bottom Left Card - Developer-First Tooling */}
          <div className="bg-black rounded-3xl p-10 shadow-2xl hover:shadow-3xl transition-shadow duration-300 text-white">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-8">
              <Code2 className="w-8 h-8 text-black" />
            </div>
            <h3 className="text-3xl font-bold text-white mb-6 font-sans">
              Developer-First Tooling
            </h3>
            <p className="text-lg text-gray-300 leading-relaxed font-sans">
              Integrated GraphiQL playground, comprehensive type definitions, and auto-generated documentation for every endpoint.
            </p>
            <div className="mt-8 p-6 bg-gray-900 rounded-2xl border border-gray-800">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              <div className="text-sm text-gray-400 font-mono">
                {`query GetUsers {\n  users {\n    id\n    name\n    email\n  }\n}`}
              </div>
            </div>
          </div>

          {/* Bottom Right Card - Global Edge Network */}
          <div className="bg-white rounded-3xl p-10 shadow-2xl hover:shadow-3xl transition-shadow duration-300">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-8">
              <Globe className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6 font-sans">
              Global Edge Network
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed font-sans">
              Powered by a globally distributed infrastructure. Get sub-50ms response times from anywhere in the world, guaranteed.
            </p>
            <div className="mt-8 flex items-center justify-center">
              <div className="relative">
                <div className="w-32 h-32 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center">
                  <Globe className="w-16 h-16 text-blue-600" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full animate-pulse"></div>
                <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-green-500 rounded-full animate-pulse"></div>
                <div className="absolute top-0 -left-2 w-4 h-4 bg-yellow-500 rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
