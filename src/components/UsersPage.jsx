import { useState, useEffect } from 'react';
import { useQuery, useLazyQuery } from '@apollo/client';
import { GET_USERS, SEARCH_USERS } from '../graphql/queries';
import { 
  Users, 
  Network, 
  Zap, 
  Filter, 
  Download, 
  Printer,
  ChevronRight,
  Plus,
  MoreVertical
} from 'lucide-react';

const UsersPage = ({ searchQuery }) => {
  const [page, setPage] = useState(1);
  const [selectedRole, setSelectedRole] = useState('ALL ROLES');
  const [filters, setFilters] = useState({});

  const searchTerm = (searchQuery ?? '').trim();

  const { data, loading, error } = useQuery(GET_USERS, {
    variables: { page, limit: 50 },
    skip: !!searchTerm,
  });

  const [searchUsers, { data: searchData, loading: searchLoading }] = useLazyQuery(SEARCH_USERS);

  useEffect(() => {
    if (searchTerm) {
      searchUsers({ variables: { q: searchTerm } });
    }
  }, [searchTerm, searchUsers]);

  const users = searchTerm ? searchData?.users?.data : data?.users?.data;
  const isLoading = searchTerm ? searchLoading : loading;
  const totalPages = data?.users?.meta?.totalPages || 1;

  // Mock stats data - in real app this would come from API
  const stats = {
    totalCurators: 1284,
    curatorsGrowth: '+12.4%',
    entityConnections: 14892,
    systemHealth: '99.98%'
  };

  if (isLoading && !users) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading users...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Error Loading Users</h3>
          <p className="text-gray-600 mb-4">Failed to load users. Please try again.</p>
          <button 
            onClick={() => window.location.reload()} 
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8" style={{ width: '1040px', minHeight: '1088px' }}>
      {/* Editorial Header */}
      <div 
        className="mb-8"
        style={{ 
          width: '976px'
        }}
      >
        {/* Breadcrumb */}
        <div className="flex items-center text-sm text-gray-600 mb-4">
          <span>Console</span>
          <ChevronRight className="w-4 h-4 mx-2" />
          <span className="text-gray-900 font-medium">Users Management</span>
        </div>
        
        {/* Page Title */}
        <h1 className="text-3xl font-bold text-gray-900 mb-2">The Directory</h1>
        <p className="text-gray-600">Manage your team members and their account permissions here.</p>
      </div>

      {/* Bento Stats Grid */}
      <div 
        className="grid grid-cols-12 gap-6 mb-8"
        style={{ 
          width: '976px', 
          height: '160px',
          rowGap: '24px',
          columnGap: '24px'
        }}
      >
        {/* Total Curators Card */}
        <div className="col-span-4 bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <span className="text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded">
              {stats.curatorsGrowth}
            </span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-1">{stats.totalCurators.toLocaleString()}</h3>
          <p className="text-sm text-gray-600">TOTAL CURATORS</p>
        </div>

        {/* Entity Connections Card */}
        <div className="col-span-4 bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Network className="w-6 h-6 text-purple-600" />
            </div>
            <span className="text-sm font-medium text-gray-600 bg-gray-100 px-2 py-1 rounded">
              Stable
            </span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-1">{stats.entityConnections.toLocaleString()}</h3>
          <p className="text-sm text-gray-600">ENTITY CONNECTIONS</p>
        </div>

        {/* System Health Card */}
        <div className="col-span-4 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 rounded-full -mr-16 -mt-16 opacity-20"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-400 rounded-full -ml-12 -mb-12 opacity-20"></div>
          
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-1">{stats.systemHealth}</h3>
            <p className="text-sm text-blue-100">SYSTEM HEALTH</p>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div 
        className="flex items-center justify-between mb-8"
        style={{ 
          width: '976px', 
          height: '66px',
          borderRadius: '8px',
          padding: '16px',
          background: '#F0F4F7'
        }}
      >
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-200 rounded-lg transition-colors">
            <Filter className="w-4 h-4" />
            Advanced Filters
          </button>
          
          <div className="flex items-center gap-2">
            {['ALL ROLES', 'ADMINS', 'EDITORS'].map((role) => (
              <button
                key={role}
                onClick={() => setSelectedRole(role)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedRole === role
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {role}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-600">Export:</span>
          <button className="p-2 text-gray-600 hover:bg-gray-200 rounded-lg transition-colors">
            <Download className="w-4 h-4" />
          </button>
          <button className="p-2 text-gray-600 hover:bg-gray-200 rounded-lg transition-colors">
            <Printer className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* High-Density Data Table */}
      <div 
        className="bg-white rounded-xl"
        style={{ 
          width: '976px', 
          height: '413px', 
          top: '568px', 
          left: '32px',
          angle: '0 deg',
          opacity: '1',
          borderRadius: '16px',
          background: '#FFFFFF',
          boxShadow: '0px 12px 40px 0px #2A34390F, 0px 12px 40px 0px #2A34390F, 0px 12px 40px 0px #2A34390F'
        }}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">All Users</h2>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Plus className="w-4 h-4" />
              Add User
            </button>
          </div>

          {/* Table */}
          <div className="overflow-x-auto" style={{ maxHeight: '250px', overflowY: 'auto' }}>
            <table className="w-full">
              <thead className="sticky top-0 bg-white z-10">
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">ID</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Username</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Contact Point</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Website</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Locale</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Engagement</th>
                </tr>
              </thead>
              <tbody>
                {users?.slice(0, 10).map((user, index) => (
                  <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm text-gray-900">#{user.id}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                          <span className="text-white text-sm font-bold">
                            {user.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{user.username}</p>
                          <p className="text-sm text-gray-600">{user.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600">{user.email}</td>
                    <td className="py-3 px-4">
                      <a 
                        href={`http://${user.website}`} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-sm text-blue-600 hover:underline"
                      >
                        {user.website}
                      </a>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600">{user.address?.city}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-sm text-gray-600">Active</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div 
            className="flex items-center justify-between"
            style={{ 
              width: '976px',
              height: '81px',
              justifyContent: 'space-between',
              angle: '0 deg',
              opacity: '1',
              padding: '24px',
              borderTopWidth: '1px',
              background: '#F0F4F74D',
              borderTop: '1px solid #A9B4B91A'
            }}
          >
            <div className="text-sm text-gray-600">
              Showing 1-10 of {stats.totalCurators.toLocaleString()} curators
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 text-gray-600 hover:bg-gray-100 rounded transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
                </svg>
              </button>
              <button className="p-2 text-gray-600 hover:bg-gray-100 rounded transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button 
                className="px-3 py-1 text-sm bg-blue-600 text-white rounded transition-colors"
              >
                1
              </button>
              <button className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded transition-colors">
                2
              </button>
              <button className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded transition-colors">
                3
              </button>
              <span className="px-3 py-1 text-sm text-gray-600">...</span>
              <button className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded transition-colors">
                129
              </button>
              <button className="p-2 text-gray-600 hover:bg-gray-100 rounded transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
              <button className="p-2 text-gray-600 hover:bg-gray-100 rounded transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UsersPage;
