import { gql } from 'apollo-angular';
import { GetPost, GetPosts, GetPostVariable } from './posts.types';
import { POST_TABLE_FIELDS_FRAGMENTS } from './posts.fragments';

export const GET_POSTS = gql<GetPosts, unknown>`
  #graphql
  query MyQuery {
    allPosts {
      ...PostTableFields
    }
    _allPostsMeta {
      count
    }
  }
  ${POST_TABLE_FIELDS_FRAGMENTS}
`;

export const GET_POST = gql<GetPost, GetPostVariable>`
  #graphql
  query MyQuery($id: ID!) {
    Post(id: $id) {
      ...PostTableFields
      Comments {
        id
      }
    }
  }
  ${POST_TABLE_FIELDS_FRAGMENTS}
`;
