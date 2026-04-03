import React from 'react';

const QuickViewGrid = () => {
  const gridItems = [
    {
      id: 1,
      title: 'Sunset Vista',
      size: 'large',
      image: 'grid1'
    },
    {
      id: 2,
      title: 'City Lights',
      size: 'medium',
      image: 'grid2'
    },
    {
      id: 3,
      title: 'Abstract',
      size: 'small',
      image: 'grid3'
    },
    {
      id: 4,
      title: 'Portrait',
      size: 'medium',
      image: 'grid4'
    },
    {
      id: 5,
      title: 'Nature',
      size: 'small',
      image: 'grid5'
    }
  ];

  return (
    <section className="quick-view-grid">
      <div className="grid-header">
        <h3>Recent Uploads</h3>
        <button className="view-all-btn">View All</button>
      </div>
      <div className="asymmetric-grid">
        {gridItems.map((item) => (
          <div key={item.id} className={`grid-item ${item.size}`}>
            <img
              src={`https://picsum.photos/seed/${item.image}/300/400.jpg`}
              alt={item.title}
            />
            <div className="image-overlay">
              <span className="image-title">{item.title}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default QuickViewGrid;
