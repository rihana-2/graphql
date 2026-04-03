import { useQuery } from '@apollo/client';
import { GET_USERS, GET_POSTS } from '../graphql/queries';
import { Users, FileText, MessageCircle, TrendingUp, Activity, Clock, ArrowUp, ArrowDown, MoreVertical } from 'lucide-react';
import { CardSkeleton, UserRowSkeleton, PostCardSkeleton } from './LoadingSkeleton';
import EmptyState from './EmptyState';
import { UserActivityChart, PostDistributionChart, TrendChart, StatsGrid } from './Charts';

/** Deterministic stand-in metrics for charts (stable across re-renders). */
function activityFromUserId(id) {
  const n = Number(id) || 0;
  return {
    posts: (n % 10) + 1,
    comments: ((n * 7) % 20) + 1,
  };
}

const DashboardOverview = () => {
  const { data: usersData, loading: usersLoading, error: usersError } = useQuery(GET_USERS, { 
    variables: { limit: 10 },
    errorPolicy: 'all'
  });
  const { data: postsData, loading: postsLoading, error: postsError } = useQuery(GET_POSTS, { 
    variables: { limit: 10 },
    errorPolicy: 'all'
  });

  const totalUsers = usersData?.users?.data?.length || 0;
  const totalPosts = postsData?.posts?.data?.length || 0;
  const totalComments = postsData?.posts?.data?.reduce((acc, post) => 
    acc + (post.comments?.data?.length || 0), 0) || 0;

  const hasError = usersError || postsError;

  // Prepare chart data
  const userActivityData = usersData?.users?.data?.slice(0, 5).map((user) => {
    const { posts, comments } = activityFromUserId(user.id);
    return {
      name: user.name.split(' ')[0],
      posts,
      comments,
    };
  }) || [];

  const postDistributionData = [
    { name: 'Tech', value: 35 },
    { name: 'Business', value: 25 },
    { name: 'Design', value: 20 },
    { name: 'Marketing', value: 15 },
    { name: 'Other', value: 5 }
  ];

  const trendData = [
    { month: 'Jan', users: 65, posts: 28 },
    { month: 'Feb', users: 78, posts: 35 },
    { month: 'Mar', users: 90, posts: 42 },
    { month: 'Apr', users: 81, posts: 38 },
    { month: 'May', users: 96, posts: 48 },
    { month: 'Jun', users: 105, posts: 52 }
  ];

  const statsData = [
    { title: 'Total Users', value: totalUsers, icon: Users, color: 'bg-blue-600', change: 12 },
    { title: 'Total Posts', value: totalPosts, icon: FileText, color: 'bg-green-600', change: 8 },
    { title: 'Total Comments', value: totalComments, icon: MessageCircle, color: 'bg-purple-600', change: -3 },
    { title: 'Growth Rate', value: '+12%', icon: TrendingUp, color: 'bg-orange-600', change: 12 }
  ];

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-brand/5 via-brand/10 to-transparent rounded-3xl p-8 border border-brand/20">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-ink tracking-tight mb-2">Dashboard Overview</h1>
            <p className="text-muted text-lg max-w-2xl">
              Welcome back! Here's what's happening with your GraphQLZero data today.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 bg-surface border border-line rounded-xl hover:bg-page/50 transition-colors duration-200 flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Last 24h
            </button>
            <button className="px-4 py-2 bg-brand text-white rounded-xl hover:bg-brand-hover transition-colors duration-200 flex items-center gap-2">
              <Activity className="w-4 h-4" />
              Refresh
            </button>
          </div>
        </div>
      </div>
      
      {hasError && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <div className="flex items-center">
            <svg className="w-5 h-5 text-red-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            <span className="text-red-800">Failed to load some data. Please try refreshing.</span>
          </div>
        </div>
      )}
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsData.map((stat, index) => {
          const Icon = stat.icon;
          const isPositive = stat.change > 0;
          const isNegative = stat.change < 0;
          
          return (
            <div key={index} className="card group hover:shadow-lg transition-all duration-300">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 ${stat.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <button className="p-2 hover:bg-page/50 rounded-lg transition-colors duration-200">
                  <MoreVertical className="w-4 h-4 text-muted" />
                </button>
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-ink">{stat.value}</h3>
                <p className="text-sm text-muted font-medium">{stat.title}</p>
                <div className={`flex items-center gap-1 text-sm font-medium ${
                  isPositive ? 'text-green-600' : isNegative ? 'text-red-600' : 'text-muted'
                }`}>
                  {isPositive && <ArrowUp className="w-3 h-3" />}
                  {isNegative && <ArrowDown className="w-3 h-3" />}
                  {stat.change > 0 && `+${stat.change}%`}
                  {stat.change < 0 && `${stat.change}%`}
                  {stat.change !== 0 && ' from last month'}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <div className="card group hover:shadow-lg transition-all duration-300">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-ink">User Activity</h2>
              <p className="text-sm text-muted mt-1">Top 5 most active users</p>
            </div>
            <button className="p-2 hover:bg-page/50 rounded-lg transition-colors duration-200">
              <MoreVertical className="w-4 h-4 text-muted" />
            </button>
          </div>
          <UserActivityChart data={userActivityData} />
        </div>
        
        <div className="card group hover:shadow-lg transition-all duration-300">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-ink">Post Distribution</h2>
              <p className="text-sm text-muted mt-1">Posts by category</p>
            </div>
            <button className="p-2 hover:bg-page/50 rounded-lg transition-colors duration-200">
              <MoreVertical className="w-4 h-4 text-muted" />
            </button>
          </div>
          <PostDistributionChart data={postDistributionData} />
        </div>
      </div>

      {/* Trend Chart */}
      <div className="card group hover:shadow-lg transition-all duration-300">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-ink">Growth Trends</h2>
            <p className="text-sm text-muted mt-1">Monthly user and post growth</p>
          </div>
          <button className="p-2 hover:bg-page/50 rounded-lg transition-colors duration-200">
            <MoreVertical className="w-4 h-4 text-muted" />
          </button>
        </div>
        <TrendChart data={trendData} />
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Recent Users */}
        <div className="card group hover:shadow-lg transition-all duration-300">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-ink">Recent Users</h2>
              <p className="text-sm text-muted mt-1">Latest registered members</p>
            </div>
            <button className="px-3 py-1.5 bg-brand/10 text-brand rounded-lg hover:bg-brand/20 transition-colors duration-200 text-sm font-medium">
              View All
            </button>
          </div>
          <div className="space-y-3">
            {usersLoading ? (
              <>
                <UserRowSkeleton />
                <UserRowSkeleton />
                <UserRowSkeleton />
              </>
            ) : usersData?.users?.data?.length > 0 ? (
              usersData.users.data.slice(0, 5).map((user) => (
                <div key={user.id} className="flex items-center justify-between p-4 bg-page/30 rounded-xl hover:bg-page/50 transition-colors duration-200">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-brand/20 to-brand/10 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-brand">{user.name.charAt(0).toUpperCase()}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-ink">{user.name}</p>
                      <p className="text-sm text-muted">{user.email}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-medium text-muted">@{user.username}</span>
                    <div className="text-xs text-muted mt-1">Active now</div>
                  </div>
                </div>
              ))
            ) : (
              <EmptyState type="users" />
            )}
          </div>
        </div>

        {/* Recent Posts */}
        <div className="card group hover:shadow-lg transition-all duration-300">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-ink">Recent Posts</h2>
              <p className="text-sm text-muted mt-1">Latest community posts</p>
            </div>
            <button className="px-3 py-1.5 bg-brand/10 text-brand rounded-lg hover:bg-brand/20 transition-colors duration-200 text-sm font-medium">
              View All
            </button>
          </div>
          <div className="space-y-3">
            {postsLoading ? (
              <>
                <PostCardSkeleton />
                <PostCardSkeleton />
                <PostCardSkeleton />
              </>
            ) : postsData?.posts?.data?.length > 0 ? (
              postsData.posts.data.slice(0, 5).map((post) => (
                <div key={post.id} className="p-4 bg-page/30 rounded-xl hover:bg-page/50 transition-colors duration-200">
                  <h3 className="font-semibold text-ink mb-2 line-clamp-1">{post.title}</h3>
                  <p className="text-sm text-muted mb-3 line-clamp-2">{post.body}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-gradient-to-br from-brand/20 to-brand/10 rounded-full flex items-center justify-center">
                        <span className="text-xs font-bold text-brand">{post.user?.name?.charAt(0).toUpperCase() || 'U'}</span>
                      </div>
                      <span className="text-sm text-muted">{post.user?.name}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-muted">
                      <div className="flex items-center gap-1">
                        <MessageCircle className="w-4 h-4" />
                        <span>{post.comments?.data?.length || 0}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <EmptyState type="posts" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
