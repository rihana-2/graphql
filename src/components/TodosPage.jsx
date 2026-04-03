import React, { useState, useEffect } from 'react';
import './TodosPage.css';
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

  return (
    <div className="todos-page">
      {/* Page Header */}
      <div className="page-header">
        <div className="header-content">
          <h1>Task Management</h1>
          <p>Curating the Graphé LZero Todos dataset with editorial precision.</p>
        </div>
        <div className="filter-tabs">
          <button 
            className={`tab ${activeFilter === 'all' ? 'active' : ''}`}
            onClick={() => setActiveFilter('all')}
          >
            All
          </button>
          <button 
            className={`tab ${activeFilter === 'pending' ? 'active' : ''}`}
            onClick={() => setActiveFilter('pending')}
          >
            Pending
          </button>
          <button 
            className={`tab ${activeFilter === 'completed' ? 'active' : ''}`}
            onClick={() => setActiveFilter('completed')}
          >
            Completed
          </button>
        </div>
      </div>

      {/* Dashboard Stats Bento */}
      <div className="stats-bento">
        <div className="stat-card">
          <div className="stat-content">
            <h3>TOTAL TASKS</h3>
            <div className="stat-value">200</div>
            <div className="stat-change positive">+12% from last sync</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-content">
            <h3>PENDING SYNC</h3>
            <div className="stat-value">84</div>
            <div className="stat-change">42% of total volume</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-content">
            <h3>COMPLETION RATE</h3>
            <div className="stat-value">58%</div>
            <div className="stat-change positive">↑ 3% from last week</div>
          </div>
        </div>
      </div>

      {/* Table Container */}
      <div className="table-container">
        <div className="table-header">
          <h2>Entries</h2>
          <div className="table-actions">
            <button className="icon-button">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
              </svg>
            </button>
            <button className="icon-button">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="1"/>
                <circle cx="12" cy="5" r="1"/>
                <circle cx="12" cy="19" r="1"/>
              </svg>
            </button>
          </div>
        </div>
        
        <div className="table-wrapper">
          <table className="todos-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>TITLE</th>
                <th>USER ID</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {filteredTodos.slice(0, 5).map((todo) => (
                <tr key={todo.id}>
                  <td>{todo.id}</td>
                  <td>{todo.title}</td>
                  <td>{todo.userId}</td>
                  <td>
                    <div className="status-toggle">
                      <label className="switch">
                        <input 
                          type="checkbox" 
                          checked={todo.status === 'completed'}
                          onChange={() => toggleStatus(todo.id)}
                        />
                        <span className="slider"></span>
                      </label>
                      <span className={`status-text ${todo.status}`}>
                        {todo.status.charAt(0).toUpperCase() + todo.status.slice(1)}
                      </span>
                    </div>
                  </td>
                  <td>
                    <button className="edit-button">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Overlay */}
        <div className="pagination-overlay">
          <div className="pagination-info">
            showing 1 to {Math.min(5, filteredTodos.length)} of {filteredTodos.length} entries
          </div>
          <div className="pagination-controls">
            <button className="page-button" disabled>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15 18 9 12 15 6"/>
              </svg>
            </button>
            <button className="page-button active">1</button>
            <button className="page-button">2</button>
            <button className="page-button">3</button>
            <button className="page-button">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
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
