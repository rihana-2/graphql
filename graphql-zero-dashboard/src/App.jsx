import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ApolloProvider } from '@apollo/client';
import { client } from './apollo';
import ErrorBoundary from './components/ErrorBoundary';
import LandingPage from './components/LandingPage';
import DashboardLayout from './components/DashboardLayout';
import DashboardOverview from './components/DashboardOverview';
import UsersPage from './components/UsersPage';
import PostsList from './components/PostsList';
import PostsPage from './components/PostsPage';
import AlbumsPage from './components/AlbumsPage';
import CommentsPage from './components/CommentsPage';
import PhotosPage from './components/PhotosPage';
import TodosPage from './components/TodosPage';
import DashboardPlaceholder from './components/DashboardPlaceholder';
import { useState } from 'react';

function App() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <ErrorBoundary>
      <ApolloProvider client={client}>
        <Router>
          <div className="App">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/posts" element={<PostsPage />} />
              <Route path="/dashboard" element={<DashboardLayout onSearch={setSearchQuery} searchPlaceholder="Search users, posts..." />}>
                <Route index element={<Navigate to="/dashboard/overview" replace />} />
                <Route path="overview" element={<DashboardOverview />} />
                <Route path="users" element={<UsersPage searchQuery={searchQuery} />} />
                <Route path="comments" element={<CommentsPage />} />
                <Route path="albums" element={<AlbumsPage />} />
                <Route path="photos" element={<PhotosPage />} />
                <Route path="todos" element={<TodosPage />} />
                <Route path="posts" element={<PostsList searchQuery={searchQuery} />} />
                <Route path="settings" element={<DashboardPlaceholder title="Settings" description="Admin console preferences." />} />
              </Route>
            </Routes>
          </div>
        </Router>
      </ApolloProvider>
    </ErrorBoundary>
  );
}

export default App;
