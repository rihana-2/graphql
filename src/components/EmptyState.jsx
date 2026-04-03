import React from 'react';
import { FileText, Users, Search, Inbox } from 'lucide-react';

const EmptyState = ({ 
  type = 'default', 
  title, 
  description, 
  action 
}) => {
  const getIcon = () => {
    switch (type) {
      case 'users':
        return <Users className="w-12 h-12 text-gray-400" />;
      case 'posts':
        return <FileText className="w-12 h-12 text-gray-400" />;
      case 'search':
        return <Search className="w-12 h-12 text-gray-400" />;
      default:
        return <Inbox className="w-12 h-12 text-gray-400" />;
    }
  };

  const getDefaultTitle = () => {
    switch (type) {
      case 'users':
        return 'No users found';
      case 'posts':
        return 'No posts found';
      case 'search':
        return 'No results found';
      default:
        return 'No data available';
    }
  };

  const getDefaultDescription = () => {
    switch (type) {
      case 'users':
        return 'There are no users to display at the moment.';
      case 'posts':
        return 'There are no posts to display at the moment.';
      case 'search':
        return 'Try adjusting your search terms or filters.';
      default:
        return 'There is no data to display at the moment.';
    }
  };

  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        {getIcon()}
      </div>
      <h3 className="text-lg font-medium text-gray-900 mb-2">
        {title || getDefaultTitle()}
      </h3>
      <p className="text-gray-600 mb-6 max-w-md">
        {description || getDefaultDescription()}
      </p>
      {action && (
        <div>
          {action}
        </div>
      )}
    </div>
  );
};

export default EmptyState;
