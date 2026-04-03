import { gql } from '@apollo/client';

export const GET_USERS = gql`
  query GetUsers {
    users {
      data {
        id
        name
        username
        email
        phone
        website
        address {
          street
          suite
          city
          zipcode
        }
        company {
          name
          catchPhrase
          bs
        }
      }
    }
  }
`;

export const GET_POSTS = gql`
  query GetPosts {
    posts {
      data {
        id
        title
        body
        user {
          id
          name
          username
          email
        }
        comments {
          data {
            id
            name
            email
            body
          }
        }
      }
    }
  }
`;

export const GET_POSTS_BY_USER = gql`
  query GetPostsByUser($id: ID!) {
    user(id: $id) {
      posts {
        data {
          id
          title
          body
          user {
            id
            name
            username
            email
          }
          comments {
            data {
              id
              name
              email
              body
            }
          }
        }
      }
    }
  }
`;

export const SEARCH_USERS = gql`
  query SearchUsers($q: String!) {
    users(options: { search: { q: $q } }) {
      data {
        id
        name
        username
        email
        phone
        website
        address {
          street
          suite
          city
          zipcode
        }
        company {
          name
          catchPhrase
          bs
        }
      }
    }
  }
`;

export const SEARCH_POSTS = gql`
  query SearchPosts($q: String!) {
    posts(options: { search: { q: $q } }) {
      data {
        id
        title
        body
        user {
          id
          name
          username
          email
        }
        comments {
          data {
            id
            name
            email
            body
          }
        }
      }
    }
  }
`;

export const GET_COMMENTS = gql`
  query GetComments {
    comments {
      data {
        id
        name
        email
        body
        post {
          id
          title
        }
      }
    }
  }
`;
