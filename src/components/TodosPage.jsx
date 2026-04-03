import React, { useState, useEffect } from 'react';
import { 
  Check, 
  X, 
  Edit, 
  Filter,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  Clock,
  TrendingUp,
  Users,
  CheckCircle
} from 'lucide-react';

const TodosPage = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [todos, setTodos] = useState([]);
  const [systemHealth, setSystemHealth] = useState({
    avgResponse: 0,
    uptime: 0
  });
  const [loading, setLoading] = useState(true);

  // Fetch todos from GraphQL API
  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const response = await fetch('https://graphqlzero.almansi.me/api', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            query: `
              query {
                todos {
                  data {
                    id
                    title
                    completed
                    user {
                      id
                    }
                  }
                }
              }
            `
          })
        });
        
        const result = await response.json();
        const formattedTodos = result.data.todos.data.map(todo => ({
          id: String(todo.id).padStart(3, '0'),
          title: todo.title,
          userId: `UID-${todo.user.id}`,
          status: todo.completed ? 'completed' : 'pending'
        }));
        
        setTodos(formattedTodos);
      } catch (error) {
        console.error('Error fetching todos:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTodos();
  }, []);

  // Simulate system health data (in real app, this would come from API)
  useEffect(() => {
    setSystemHealth({
      avgResponse: 124,
      uptime: 99.9
    });
  }, []);

  const toggleStatus = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id 
        ? { ...todo, status: todo.status === 'completed' ? 'pending' : 'completed' }
        : todo
    ));
  };

  const filteredTodos = todos.filter(todo => {
    if (activeFilter === 'all') return true;
    return todo.status === activeFilter;
  });

  const stats = {
    total: todos.length,
    pending: todos.filter(t => t.status === 'pending').length,
    completed: todos.filter(t => t.status === 'completed').length,
    completionRate: todos.length > 0 ? Math.round((todos.filter(t => t.status === 'completed').length / todos.length) * 100) : 0
  };

  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center bg-gray-50 min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading todos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Page Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Task Management</h1>
          <p className="text-gray-600 mt-1">Curating the Graphé LZero Todos dataset with editorial precision.</p>
        </div>
        <div className="flex bg-gray-100 rounded-lg p-1">
          {['all', 'pending', 'completed'].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeFilter === filter
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Dashboard Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">TOTAL TASKS</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{stats.total}</p>
              <p className="text-sm text-green-600 mt-2">+12% from last sync</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">PENDING SYNC</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{stats.pending}</p>
              <p className="text-sm text-gray-600 mt-2">{Math.round((stats.pending / stats.total) * 100)}% of total volume</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">COMPLETION RATE</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{stats.completionRate}%</p>
              <p className="text-sm text-green-600 mt-2">↑ 3% from last week</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        {/* Table Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Entries</h2>
          <div className="flex gap-2">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Filter className="w-5 h-5 text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <MoreVertical className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredTodos.slice(0, 5).map((todo) => (
                <tr key={todo.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {todo.id}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {todo.title}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {todo.userId}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => toggleStatus(todo.id)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          todo.status === 'completed' ? 'bg-blue-600' : 'bg-gray-200'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            todo.status === 'completed' ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                      <span className={`text-sm font-medium ${
                        todo.status === 'completed' ? 'text-blue-600' : 'text-gray-600'
                      }`}>
                        {todo.status.charAt(0).toUpperCase() + todo.status.slice(1)}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <Edit className="w-4 h-4 text-gray-600" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-between items-center p-6 bg-gray-50 border-t border-gray-200">
          <p className="text-sm text-gray-600">
            showing 1 to {Math.min(5, filteredTodos.length)} of {filteredTodos.length} entries
          </p>
          <div className="flex gap-2">
            <button className="p-2 hover:bg-white rounded-lg transition-colors border border-gray-300">
              <ChevronLeft className="w-4 h-4 text-gray-600" />
            </button>
            <button className="px-3 py-1 bg-blue-600 text-white rounded-lg text-sm font-medium">1</button>
            <button className="px-3 py-1 hover:bg-white rounded-lg transition-colors text-sm font-medium border border-gray-300">2</button>
            <button className="px-3 py-1 hover:bg-white rounded-lg transition-colors text-sm font-medium border border-gray-300">3</button>
            <button className="p-2 hover:bg-white rounded-lg transition-colors border border-gray-300">
              <ChevronRight className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Contextual Insight Panel */}
      <div 
        className="grid w-full"
        style={{
          width: 944,
          height: 180,
          display: 'grid',
          gridTemplateRows: '1',
          gridTemplateColumns: '12',
          rowGap: '32px',
          columnGap: '32px',
        }}
      >
        {/* System Health & Latency Panel */}
        <div
          style={{
            width: 618.67,
            height: 180,
            borderRadius: '8px',
            paddingTop: '32px',
            paddingRight: '32px',
            paddingBottom: '57px',
            paddingLeft: '32px',
            background: '#F0F4F7',
            gridColumnStart: 1,
            gridColumnEnd: 9,
            gridRowStart: 1,
            gridRowEnd: 2,
          }}
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">System Health & Latency</h3>
          <div className="flex items-center gap-8">
            <div>
              <p className="text-xs font-medium uppercase text-gray-500">AVG. RESPONSE</p>
              <p className="text-2xl font-bold text-blue-600">{systemHealth.avgResponse}ms</p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase text-gray-500">UPTIME</p>
              <p className="text-2xl font-bold text-gray-800">{systemHealth.uptime}%</p>
            </div>
          </div>
          {/* Graph placeholder */}
          <div className="mt-4 h-16 bg-gray-200 rounded opacity-50 flex items-center justify-center">
            <div className="flex gap-1 items-end">
              <div className="w-2 h-4 bg-blue-300 rounded"></div>
              <div className="w-2 h-6 bg-blue-400 rounded"></div>
              <div className="w-2 h-8 bg-blue-500 rounded"></div>
              <div className="w-2 h-6 bg-blue-400 rounded"></div>
              <div className="w-2 h-10 bg-blue-600 rounded"></div>
              <div className="w-2 h-7 bg-blue-400 rounded"></div>
              <div className="w-2 h-5 bg-blue-300 rounded"></div>
            </div>
          </div>
        </div>

        {/* Developer Tip Panel */}
        <div
          style={{
            width: 293.33,
            height: 180,
            borderRadius: '8px',
            padding: '32px',
            background: '#0B0F10',
            gridColumnStart: 9,
            gridColumnEnd: 13,
            gridRowStart: 1,
            gridRowEnd: 2,
          }}
        >
          <p className="text-xs font-medium uppercase text-gray-400 mb-2">DEVELOPER TIP</p>
          <p className="text-white text-lg leading-relaxed mb-4">
            Optimize your queries by using targeted fragments.
          </p>
          <a 
            href="https://graphqlzero.almansi.me/docs" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-blue-400 hover:text-blue-300 font-medium transition-colors"
          >
            Read Documentation
            <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
};

export default TodosPage;
