import React, { useState } from 'react';
import { useQuery } from '@apollo/client';
import { GET_COMMENTS } from '../graphql/queries';

const CommentsTable = ({ filter = 'all' }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [expandedComments, setExpandedComments] = useState([]);

  const { loading, error, data } = useQuery(GET_COMMENTS);

  const allComments = data?.comments?.data || [];
  
  // Filter comments based on the selected filter
  const filteredComments = allComments.filter(comment => {
    switch (filter) {
      case 'unread':
        // Simulate unread - in real app, this would come from API
        return comment.id % 3 === 0;
      case 'flagged':
        // Simulate flagged - in real app, this would come from API
        return comment.id % 5 === 0;
      default:
        return true;
    }
  });

  const totalPages = Math.ceil(filteredComments.length / 5);
  const totalComments = filteredComments.length;
  const startIndex = (currentPage - 1) * 5;
  const endIndex = startIndex + 5;
  const currentComments = filteredComments.slice(startIndex, endIndex);

  const toggleExpandComment = (id) => {
    setExpandedComments(prev => 
      prev.includes(id) 
        ? prev.filter(commentId => commentId !== id)
        : [...prev, id]
    );
  };

  const handleApprove = (id) => {
    console.log('Approve comment:', id);
  };

  const handleDelete = (id) => {
    console.log('Delete comment:', id);
  };

  const handleMarkAsSpam = (id) => {
    console.log('Mark as spam:', id);
  };

  if (loading) return <div>Loading comments...</div>;
  if (error) return <div>Error loading comments: {error.message}</div>;

  return (
    <div 
      className="comments-table-container"
      style={{
        width: '895.8800048828125px',
        height: '628.5px',
        transform: 'rotate(0deg)',
        opacity: 1,
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      <div className="flex-1 overflow-hidden">
        <table className="w-full h-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">AUTHOR</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">EMAIL ADDRESS</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">EXCERPT</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {currentComments.map((comment) => (
              <React.Fragment key={comment.id}>
                <tr className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-gray-900">#{comment.id}</td>
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{comment.name}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{comment.email}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    <div>
                      <div style={{
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden'
                      }}>
                        {comment.body.length > 100 
                          ? `${comment.body.substring(0, 100)}...` 
                          : comment.body}
                      </div>
                      <button 
                        className="text-blue-600 hover:text-blue-800 text-xs mt-1"
                        onClick={() => toggleExpandComment(comment.id)}
                      >
                        {expandedComments.includes(comment.id) ? 'Hide' : 'Show'} Full Message Body
                      </button>
                    </div>
                  </td>
                </tr>
                {expandedComments.includes(comment.id) && (
                  <tr>
                    <td colSpan="4" className="px-4 py-4 bg-gray-50">
                      <div className="space-y-4">
                        <div className="bg-white p-4 rounded-lg border border-gray-200">
                          <h4 className="font-medium text-gray-900 mb-2">Full Message Body</h4>
                          <p className="text-gray-700 text-sm">{comment.body}</p>
                          <div className="mt-4 flex gap-2">
                            <button 
                              className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition-colors"
                              onClick={() => handleApprove(comment.id)}
                            >
                              APPROVE
                            </button>
                            <button 
                              className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700 transition-colors"
                              onClick={() => handleDelete(comment.id)}
                            >
                              DELETE
                            </button>
                            <button 
                              className="px-3 py-1 bg-yellow-600 text-white text-sm rounded hover:bg-yellow-700 transition-colors"
                              onClick={() => handleMarkAsSpam(comment.id)}
                            >
                              MARK AS SPAM
                            </button>
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="border-t border-gray-200 px-4 py-3 flex items-center justify-between bg-white">
        <div className="text-sm text-gray-700">
          Showing {startIndex + 1} - {Math.min(endIndex, totalComments)} of {totalComments} comments
        </div>
        <div className="flex items-center gap-2">
          <button 
            className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
          >
            Previous
          </button>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map(page => (
              <button
                key={page}
                className={`px-3 py-1 text-sm rounded ${
                  page === currentPage 
                    ? 'bg-blue-600 text-white' 
                    : 'border border-gray-300 hover:bg-gray-50'
                }`}
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </button>
            ))}
            {totalPages > 5 && (
              <>
                <span className="px-2 text-gray-500">...</span>
                <button
                  className={`px-3 py-1 text-sm rounded ${
                    totalPages === currentPage 
                      ? 'bg-blue-600 text-white' 
                      : 'border border-gray-300 hover:bg-gray-50'
                  }`}
                  onClick={() => setCurrentPage(totalPages)}
                >
                  {totalPages}
                </button>
              </>
            )}
          </div>
          <button 
            className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default CommentsTable;
