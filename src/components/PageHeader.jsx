import React from 'react';

const PageHeader = () => {
  return (
    <header className="page-header">
      <div className="header-left">
        <h1>Albums</h1>
      </div>
      <div className="header-right">
        <button className="btn-primary">Create New Album</button>
        <div className="user-profile">
          <img src="https://picsum.photos/seed/user-avatar/32/32.jpg" alt="User Avatar" />
        </div>
      </div>
    </header>
  );
};

export default PageHeader;
