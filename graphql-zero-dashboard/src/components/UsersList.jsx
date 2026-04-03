import { useState, useEffect } from 'react';
import { useQuery, useLazyQuery } from '@apollo/client';
import { GET_USERS, SEARCH_USERS } from '../graphql/queries';
import { MapPin, Building, Phone, Globe } from 'lucide-react';
import Pagination from './Pagination';
import { TableSkeleton } from './LoadingSkeleton';
import EmptyState from './EmptyState';
import SearchFilters from './SearchFilters';

const UsersList = ({ searchQuery }) => {
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({});

  const searchTerm = (searchQuery ?? '').trim();

  const { data, loading, error } = useQuery(GET_USERS, {
    variables: { page, limit: 10 },
    skip: !!searchTerm,
  });

  const [searchUsers, { data: searchData, loading: searchLoading }] = useLazyQuery(SEARCH_USERS);

  useEffect(() => {
    if (searchTerm) {
      searchUsers({ variables: { q: searchTerm } });
    }
  }, [searchTerm, searchUsers]);

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    setPage(1); // Reset to first page when filters change
  };

  const handleClearFilters = () => {
    setFilters({});
    setPage(1);
  };

  // Filter users based on active filters
  const getFilteredUsers = (users) => {
    if (!users || Object.keys(filters).length === 0) return users;
    
    return users.filter(user => {
      if (filters.company && !user.company?.name?.toLowerCase().includes(filters.company.toLowerCase())) {
        return false;
      }
      if (filters.city && !user.address?.city?.toLowerCase().includes(filters.city.toLowerCase())) {
        return false;
      }
      if (filters.website && !user.website?.toLowerCase().includes(filters.website.toLowerCase())) {
        return false;
      }
      return true;
    });
  };

  const users = searchTerm ? searchData?.users?.data : getFilteredUsers(data?.users?.data);
  const isLoading = searchTerm ? searchLoading : loading;
  const totalPages = data?.users?.meta?.totalPages || 1;

  if (isLoading) {
    return (
      <div>
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Users</h1>
          <div className="text-sm text-gray-600">Loading...</div>
        </div>
        <TableSkeleton rows={10} columns={3} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="card text-center">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">Error Loading Users</h3>
        <p className="text-gray-600 mb-4">Failed to load users. Please try again.</p>
        <button 
          onClick={() => window.location.reload()} 
          className="btn-primary"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Users</h1>
        <div className="text-sm text-gray-600">
          {users?.length || 0} users found
        </div>
      </div>

      {/* Advanced Filters */}
      {!searchTerm && (
        <SearchFilters
          type="users"
          filters={filters}
          onFiltersChange={handleFiltersChange}
          onClearFilters={handleClearFilters}
        />
      )}

      {/* Search Results */}
      {searchTerm && (
        <div className="mb-4 p-3 bg-blue-50 rounded-lg">
          <p className="text-blue-800">
            Search results for: <strong>"{searchTerm}"</strong>
          </p>
        </div>
      )}

      {/* Users Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {users?.map((user) => (
          <div key={user.id} className="card">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{user.name}</h3>
                  <p className="text-sm text-gray-600">@{user.username}</p>
                </div>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                <span className="font-medium">Email:</span>
                <span className="truncate">{user.email}</span>
              </div>
              
              <div className="flex items-center gap-2 text-gray-600">
                <Phone className="w-4 h-4" />
                <span>{user.phone}</span>
              </div>

              <div className="flex items-center gap-2 text-gray-600">
                <Globe className="w-4 h-4" />
                <a 
                  href={`http://${user.website}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  {user.website}
                </a>
              </div>

              <div className="flex items-start gap-2 text-gray-600">
                <MapPin className="w-4 h-4 mt-0.5" />
                <span>
                  {user.address?.suite}, {user.address?.street}, {user.address?.city}
                </span>
              </div>

              <div className="flex items-start gap-2 text-gray-600">
                <Building className="w-4 h-4 mt-0.5" />
                <div>
                  <p className="font-medium">{user.company?.name}</p>
                  <p className="text-xs italic">{user.company?.catchPhrase}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {users?.length === 0 && (
        <EmptyState 
          type="users"
          title={searchTerm ? "No users found" : "No users available"}
          description={searchTerm ? "No users match your search criteria. Try different keywords." : "There are no users to display at the moment."}
        />
      )}

      {/* Pagination */}
      {!searchTerm && totalPages > 1 && (
        <div className="mt-8">
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </div>
      )}
    </div>
  );
};

export default UsersList;
