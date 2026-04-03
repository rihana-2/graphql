import React from 'react';
import { useAlbumsData } from '../hooks/useAlbumsData';

const QuickViewGrid = () => {
  const { photos, albums, users, loading } = useAlbumsData();
  
  const galleryData = photos.slice(0, 4).map((photo, index) => {
    const user = users[index % users.length];
    const album = albums[index % albums.length];
    
    return {
      id: photo.id,
      title: album.title || `Gallery Collection ${photo.id}`,
      subtitle: index === 0 ? `Curated by ${user?.name || 'Leanne Graham'}` : 
                 index === 3 ? `Updated ${Math.floor(Math.random() * 60) + 1} mins ago` :
                 `Shared by ${user?.name || 'User'}`,
      image: photo.thumbnailUrl || `gallery${photo.id}`,
      position: index
    };
  });

  const getCardClass = (index) => {
    if (index === 0) return 'large-first';
    if (index === 1) return 'medium-1';
    if (index === 2) return 'medium-2';
    if (index === 3) return 'large-fourth';
    return 'large-first';
  };

  return (
    <section className="quick-view-grid">
      <div className="grid-header">
        <h3>Recent Gallery Activity</h3>
        <button className="view-all-btn">View All</button>
      </div>
      <div className="asymmetric-grid">
        {loading ? (
          <div style={{gridColumn: '1 / -1', textAlign: 'center', padding: '40px'}}>
            Loading recent activity...
          </div>
        ) : galleryData.map((item, index) => (
          <div key={item.id} className={`grid-item ${getCardClass(index)}`}>
            <img
              src={item.image}
              alt={item.title}
              onError={(e) => {
                e.target.src = `https://picsum.photos/seed/${item.id}/300/160.jpg`;
              }}
            />
            <div className="grid-content">
              <div className="grid-title">{item.title}</div>
              <div className="grid-subtitle">{item.subtitle}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default QuickViewGrid;
