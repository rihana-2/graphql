import { useState, useEffect } from 'react';
import { useQuery, useLazyQuery } from '@apollo/client';
import { GET_POSTS, SEARCH_POSTS } from '../graphql/queries';
import { Heart, MessageCircle, Share2, Calendar, User as UserIcon, Eye, TrendingUp, Clock, Search, Bell, Menu, Filter, Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import Pagination from './Pagination';
import { TableSkeleton } from './LoadingSkeleton';
import EmptyState from './EmptyState';

const PostsList = ({ searchQuery }) => {
  const [page, setPage] = useState(1);

  const searchTerm = (searchQuery ?? '').trim();

  const { data, loading, error } = useQuery(GET_POSTS, {
    skip: !!searchTerm,
  });

  const [searchPosts, { data: searchData, loading: searchLoading }] = useLazyQuery(SEARCH_POSTS);

  useEffect(() => {
    if (searchTerm) {
      searchPosts({ variables: { q: searchTerm } });
    }
  }, [searchTerm, searchPosts]);

  const posts = searchTerm ? searchData?.posts?.data : data?.posts?.data;
  const isLoading = searchTerm ? searchLoading : loading;
  const totalPages = 10; // Fixed pagination for now

  if (isLoading) {
    return (
      <div>
        {/* Posts Header */}
        <header 
          className="bg-white border-b border-gray-200 flex items-center justify-between"
          style={{
            width: '976px',
            height: '62px',
            opacity: 1,
            transform: 'rotate(0deg)',
            top: '32px',
            left: '32px'
          }}
        >
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Menu className="w-5 h-5 text-gray-600" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">P</span>
              </div>
              <h1 className="text-xl font-bold text-gray-900">Posts</h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Plus className="w-4 h-4" />
              <span className="text-sm font-medium">New Post</span>
            </button>
            <button className="flex items-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
              <Filter className="w-4 h-4" />
              <span className="text-sm font-medium">Filter</span>
            </button>
            <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
              <UserIcon className="w-4 h-4 text-gray-600" />
            </div>
          </div>
        </header>
        
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <TableSkeleton key={i} className="h-32 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-500 mb-4">Error loading posts</div>
        <p className="text-gray-600">{error.message}</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Posts Header - First Card */}
      <header 
        className="bg-white border-b border-gray-200 flex items-center justify-between"
        style={{
          width: '100%',
          height: '168px',
          opacity: 1,
          transform: 'rotate(0deg)'
        }}
      >
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Menu className="w-5 h-5 text-gray-600" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <h1 className="text-xl font-bold text-gray-900">Posts</h1>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Plus className="w-4 h-4" />
            <span className="text-sm font-medium">New Post</span>
          </button>
          <button className="flex items-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
            <Filter className="w-4 h-4" />
            <span className="text-sm font-medium">Filter</span>
          </button>
          <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Bell className="w-5 h-5 text-gray-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
            <UserIcon className="w-4 h-4 text-gray-600" />
          </div>
        </div>
      </header>

      {/* Stats Cards Section - Second Card */}
      <div 
        className="bg-white border-b border-gray-200"
        style={{
          width: '100%',
          height: '331px',
          opacity: 1,
          transform: 'rotate(0deg)',
          borderTop: '1px solid #A9B4B90D',
          background: '#FFFFFF'
        }}
      >
        <div className="p-8">
          <div className="grid grid-cols-4 gap-6">
            <div className="bg-white rounded-xl p-4 border border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                <span className="text-xs text-green-600 font-medium">+12%</span>
              </div>
              <div className="text-2xl font-bold text-gray-900">{posts?.length || 0}</div>
              <div className="text-sm text-gray-600">Total Posts</div>
            </div>
            
            <div className="bg-white rounded-xl p-4 border border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <Eye className="w-5 h-5 text-purple-600" />
                <span className="text-xs text-green-600 font-medium">+8%</span>
              </div>
              <div className="text-2xl font-bold text-gray-900">24.5K</div>
              <div className="text-sm text-gray-600">Total Views</div>
            </div>
            
            <div className="bg-white rounded-xl p-4 border border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <Heart className="w-5 h-5 text-red-600" />
                <span className="text-xs text-green-600 font-medium">+24%</span>
              </div>
              <div className="text-2xl font-bold text-gray-900">1.2K</div>
              <div className="text-sm text-gray-600">Total Likes</div>
            </div>
            
            <div className="bg-white rounded-xl p-4 border border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <MessageCircle className="w-5 h-5 text-green-600" />
                <span className="text-xs text-green-600 font-medium">+15%</span>
              </div>
              <div className="text-2xl font-bold text-gray-900">
                {posts?.reduce((acc, post) => acc + (post.comments?.data?.length || 0), 0) || 0}
              </div>
              <div className="text-sm text-gray-600">Comments</div>
            </div>
          </div>
        </div>
      </div>

      {/* Posts List Section - Third Card */}
      <div 
        className="bg-white border-b border-gray-200 overflow-y-auto"
        style={{
          width: '100%',
          height: '135.5px',
          opacity: 1,
          transform: 'rotate(0deg)',
          borderTop: '1px solid #A9B4B90D'
        }}
      >
        <div className="p-6">
          {/* Search Results */}
          {searchTerm && (
            <div className="mb-4 p-4 bg-blue-50 rounded-xl border border-blue-200">
              <p className="text-blue-800">
                Search results for: <strong>"{searchTerm}"</strong>
              </p>
              <p className="text-blue-600 text-sm mt-1">
                Found {posts?.length || 0} posts
              </p>
            </div>
          )}

          {/* Posts List */}
          <div className="space-y-4">
            {posts?.slice(0, 1).map((post) => (
              <div key={post.id} className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
                {/* Post Header */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <UserIcon className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">User {post.userId}</h3>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <Calendar className="w-3 h-3" />
                          <span>2 hours ago</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                        Published
                      </span>
                      <button className="p-1 hover:bg-gray-100 rounded">
                        <Share2 className="w-4 h-4 text-gray-500" />
                      </button>
                    </div>
                  </div>

                  {/* Post Title */}
                  <h2 className="text-xl font-bold text-gray-900 mb-3 hover:text-blue-600 cursor-pointer transition-colors">
                    {post.title}
                  </h2>

                  {/* Post Content */}
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {post.body}
                  </p>

                  {/* Post Stats */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-6">
                      <button className="flex items-center gap-2 text-gray-600 hover:text-red-600 transition-colors">
                        <Heart className="w-4 h-4" />
                        <span className="text-sm">{(Number(post.id) * 37) % 100}</span>
                      </button>
                      
                      <button className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors">
                        <MessageCircle className="w-4 h-4" />
                        <span className="text-sm">{post.comments?.data?.length || 0}</span>
                      </button>
                      
                      <button className="flex items-center gap-2 text-gray-600 hover:text-green-600 transition-colors">
                        <Share2 className="w-4 h-4" />
                        <span className="text-sm">Share</span>
                      </button>
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Eye className="w-4 h-4" />
                      <span>{100 + ((Number(post.id) * 13) % 900)} views</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Empty State if no posts */}
      {posts?.length === 0 && (
        <div 
          className="bg-white border-b border-gray-200"
          style={{
            width: '100%',
            height: '135.5px',
            opacity: 1,
            transform: 'rotate(0deg)',
            borderTop: '1px solid #A9B4B91A',
          }}
        >
          <div className="p-6">
            <EmptyState 
              type="posts"
              title={searchTerm ? "No posts found" : "No posts available"}
              description={searchTerm ? "No posts match your search criteria. Try different keywords." : "There are no posts to display at the moment."}
            />
          </div>
        </div>
      )}

      {/* Pagination Section - Fourth Card */}
      <div 
        className=""
        style={{
          width: '100%',
          height: '113px',
          opacity: 1,
          transform: 'rotate(0deg)',
          background: '#F0F4F7',
          borderTop: '1px solid #A9B4B91A',
          paddingTop: '32px',
          paddingRight: '32.02px',
          paddingBottom: '32px',
          paddingLeft: '32px',
          justifyContent: 'space-between'
        }}
      >
        <div className="flex items-center justify-between">
          <button 
            onClick={() => setPage(Math.max(1, page - 1))}
            disabled={page === 1}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="text-sm font-medium">Previous</span>
          </button>
          
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Page</span>
            <span className="text-sm font-bold text-gray-900">{page}</span>
            <span className="text-sm text-gray-600">of {totalPages}</span>
          </div>
          
          <button 
            onClick={() => setPage(Math.min(totalPages, page + 1))}
            disabled={page === totalPages}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            <span className="text-sm font-medium">Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostsList;
