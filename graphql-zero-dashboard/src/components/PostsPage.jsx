import React from 'react';
import PostsHeader from './PostsHeader';
import PostsMainContent from './PostsMainContent';

const PostsPage = () => {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F0F4F7' }}>
      {/* Posts Header */}
      <PostsHeader />
      
      {/* Main Content Canvas */}
      <main 
        className="mx-auto"
        style={{
          width: '1040px',
          height: '1461.5px',
          maxWidth: '1280px',
          opacity: 1,
          transform: 'rotate(0deg)'
        }}
      >
        <div className="p-6">
          <PostsMainContent />
        </div>
      </main>
    </div>
  );
};

export default PostsPage;
