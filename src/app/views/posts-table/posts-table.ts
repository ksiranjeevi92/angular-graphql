import { HttpClient } from '@angular/common/http';
import { Component, OnDestroy, OnInit, Query } from '@angular/core';
import { environments } from '../../../environments/environments.development';
import { Apollo, gql, QueryRef } from 'apollo-angular';
import { TableModule } from 'primeng/table';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { Subscription } from 'rxjs';
import { GET_POST, GET_POSTS } from '../../graphql/posts.queries';
import { allPostsMeta, GetPosts, TablePost } from '../../graphql/posts.types';

@Component({
  selector: 'app-posts-table',
  imports: [TableModule, ProgressSpinnerModule],
  templateUrl: './posts-table.html',
  styleUrl: './posts-table.scss',
})
export class PostsTable implements OnInit, OnDestroy {
  posts: TablePost[] = [];

  loading: boolean = false;

  postQuery!: QueryRef<GetPosts>;

  private sub!: Subscription;

  postsTotalCount: number = 0;

  constructor(
    private http: HttpClient,
    private apollo: Apollo,
  ) {}

  ngOnInit(): void {
    // this.getPosts().subscribe({
    //   next: (data) => {
    //     console.log('RES', data);
    //   },
    //   error: (err) => {
    //     console.error(err);
    //   },
    //   complete: () => {
    //     console.log('Complete');
    //   },
    // });

    this.postQuery = this.apollo.watchQuery({
      query: GET_POSTS,
      //pollInterval: 5000,
    });

    //this.postQuery.startPolling(5000);

    this.sub = this.postQuery.valueChanges.subscribe((data) => {
      this.posts = [...(data.data.allPosts ?? [])];
      if (data.data) {
        this.postsTotalCount = data.data._allPostsMeta.count;
      }
      this.loading = data.loading;
    });
  }

  refresh() {
    this.postQuery.refetch();
  }

  getPost(id: string): void {
    this.apollo
      .query({ query: GET_POST, variables: { id } })
      .subscribe((data) => {
        console.log(data.data.Post);
      });
  }

  getPosts() {
    const body = {
      query: GET_POSTS,
    };

    return this.http.post<any>(environments.apiUrl, body);
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
    //this.postQuery.stopPolling();
  }
}
