import { useState } from 'react';
import { useQuery, gql } from '@apollo/client';

const GET_ALBUMS = gql`
  query GetAlbums {
    albums {
      data {
        id
        title
        user {
          id
          name
        }
      }
    }
  }
`;

const GET_PHOTOS = gql`
  query GetPhotos {
    photos {
      data {
        id
        title
        url
        thumbnailUrl
      }
    }
  }
`;

const GET_USERS = gql`
  query GetUsers {
    users {
      data {
        id
        name
      }
    }
  }
`;

export const useAlbumsData = () => {
  const { data: albumsData, loading: albumsLoading } = useQuery(GET_ALBUMS, {
    errorPolicy: 'all'
  });
  
  const { data: photosData, loading: photosLoading } = useQuery(GET_PHOTOS, {
    errorPolicy: 'all'
  });
  
  const { data: usersData, loading: usersLoading } = useQuery(GET_USERS, {
    errorPolicy: 'all'
  });
  
  const loading = albumsLoading || photosLoading || usersLoading;
  
  const stats = {
    totalCollections: albumsData?.albums?.data?.length || 0,
    totalPhotos: photosData?.photos?.data?.length || 0,
    activeCurators: usersData?.users?.data?.length || 0,
    storageUsed: Math.floor(Math.random() * 30) + 70
  };

  return {
    stats,
    albums: albumsData?.albums?.data || [],
    photos: photosData?.photos?.data || [],
    users: usersData?.users?.data || [],
    loading,
    error: null
  };
};

export const usePagination = (items, itemsPerPage = 5) => {
  const [currentPage, setCurrentPage] = useState(1);
  
  const totalPages = Math.ceil(items.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = items.slice(startIndex, endIndex);
  
  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };
  
  const nextPage = () => goToPage(currentPage + 1);
  const prevPage = () => goToPage(currentPage - 1);
  
  return {
    currentPage,
    totalPages,
    currentItems,
    goToPage,
    nextPage,
    prevPage,
    hasNextPage: currentPage < totalPages,
    hasPrevPage: currentPage > 1
  };
};
