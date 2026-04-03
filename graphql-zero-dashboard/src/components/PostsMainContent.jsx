import React from 'react';
import { useQuery } from '@apollo/client';
import { GET_POSTS } from '../graphql/queries';
import { Heart, MessageCircle, Share2, Calendar, User as UserIcon, Eye, TrendingUp, Clock } from 'lucide-react';
import LoadingSkeleton from './LoadingSkeleton';

const PostsMainContent = () => {
  const { data, loading, error } = useQuery(GET_POSTS, { 
    variables: { limit: 20 },
    errorPolicy: 'all'
  });

  const posts = data?.posts?.data || [];

  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <LoadingSkeleton key={i} className="h-32 rounded-xl" />
        ))}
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
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            <span className="text-xs text-green-600 font-medium">+12%</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">{posts.length}</div>
          <div className="text-sm text-gray-600">Total Posts</div>
        </div>
        
        <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <Eye className="w-5 h-5 text-purple-600" />
            <span className="text-xs text-green-600 font-medium">+8%</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">24.5K</div>
          <div className="text-sm text-gray-600">Total Views</div>
        </div>
        
        <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <Heart className="w-5 h-5 text-red-600" />
            <span className="text-xs text-green-600 font-medium">+24%</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">1.2K</div>
          <div className="text-sm text-gray-600">Total Likes</div>
        </div>
        
        <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <MessageCircle className="w-5 h-5 text-green-600" />
            <span className="text-xs text-green-600 font-medium">+15%</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">856</div>
          <div className="text-sm text-gray-600">Comments</div>
        </div>
      </div>

      {/* Posts List */}
      <div className="space-y-4">
        {posts.map((post) => (
          <div key={post.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow shadow-sm">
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
              <p className="text-gray-600 mb-4 line-clamp-3">
                {post.body}
              </p>

              {/* Post Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">Technology</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">Development</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">GraphQL</span>
              </div>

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

            {/* Comments Preview */}
            {post.comments?.data?.length > 0 && (
              <div className="bg-gray-50 px-6 py-4 border-t border-gray-100">
                <div className="flex items-center gap-2 mb-3">
                  <MessageCircle className="w-4 h-4 text-gray-500" />
                  <span className="text-sm font-medium text-gray-700">Recent Comments</span>
                </div>
                <div className="space-y-2">
                  {post.comments.data.slice(0, 2).map((comment) => (
                    <div key={comment.id} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <UserIcon className="w-3 h-3 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium text-gray-900">{comment.name}</span>
                          <span className="text-xs text-gray-500">• 1h ago</span>
                        </div>
                        <p className="text-sm text-gray-600 line-clamp-2">{comment.body}</p>
                      </div>
                    </div>
                  ))}
                </div>
                {post.comments.data.length > 2 && (
                  <button className="text-sm text-blue-600 hover:text-blue-700 font-medium mt-2">
                    View all {post.comments.data.length} comments →
                  </button>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center py-8">
        <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
          Load More Posts
        </button>
      </div>
    </div>
  );
};

export default PostsMainContent;
