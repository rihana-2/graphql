import React from 'react';
import PageHeader from './PageHeader';
import DashboardStats from './DashboardStats';
import AlbumsTable from './AlbumsTable';
import QuickViewGrid from './QuickViewGrid';
import './AlbumsPage.css';

const AlbumsPage = () => {
  return (
    <div className="main-container">
      <PageHeader />
      <DashboardStats />
      <AlbumsTable />
      <QuickViewGrid />
    </div>
  );
};

export default AlbumsPage;
