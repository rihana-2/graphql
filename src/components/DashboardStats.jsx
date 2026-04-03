import React from 'react';

const DashboardStats = () => {
  const stats = [
    {
      title: 'TOTAL COLLECTIONS',
      value: '1,248',
      change: '+12%',
      changeType: 'positive',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="2"/>
          <path d="M9 9h6v6H9z"/>
        </svg>
      )
    },
    {
      title: 'TOTAL PHOTOS',
      value: '42.5k',
      change: '↑ 3k',
      changeType: 'positive',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"/>
          <path d="M12 6v6l4 2"/>
        </svg>
      )
    },
    {
      title: 'ACTIVE CURATORS',
      value: '89',
      change: 'Real-time',
      changeType: 'neutral',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
          <circle cx="12" cy="7" r="4"/>
        </svg>
      )
    },
    {
      title: 'STORAGE USED',
      value: '84%',
      changeType: 'progress',
      progress: 84,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
          <polyline points="7 10 12 15 17 10"/>
          <line x1="12" y1="15" x2="12" y2="3"/>
        </svg>
      )
    }
  ];

  return (
    <section className="dashboard-stats">
      {stats.map((stat, index) => (
        <div key={index} className="stat-card">
          <div className="stat-icon">
            {stat.icon}
          </div>
          <div className="stat-content">
            <h3>{stat.title}</h3>
            <p className="stat-value">{stat.value}</p>
            {stat.changeType === 'progress' ? (
              <div className="progress-bar">
                <div className="progress-fill" style={{width: `${stat.progress}%`}}></div>
              </div>
            ) : (
              <span className={`stat-change ${stat.changeType}`}>{stat.change}</span>
            )}
          </div>
        </div>
      ))}
    </section>
  );
};

export default DashboardStats;
