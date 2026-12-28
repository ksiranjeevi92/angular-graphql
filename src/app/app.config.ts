import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
  inject,
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
import { APOLLO_FLAGS, provideApollo } from 'apollo-angular';

import {
  ApolloClientOptions,
  ApolloLink,
  InMemoryCache,
} from '@apollo/client/core';
import { HttpLink } from 'apollo-angular/http';
import { setContext } from '@apollo/client/link/context';
import { environments } from '../environments/environments.development';

export function createApollo(): ApolloClientOptions<any> {
  const uri: string = environments.apiUrl;
  const httpLink: HttpLink = inject(HttpLink);
  const auth = setContext(() => {
    return {
      headers: {
        Auth: 'test',
      },
    };
  });
  return {
    link: ApolloLink.from([
      auth,
      httpLink.create({ uri, withCredentials: false }),
    ]),
    cache: new InMemoryCache(),
  };
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(),
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(),
    provideApollo(createApollo),
    {
      provide: APOLLO_FLAGS,
      useValue: {
        useIntialLoading: true,
      },
    },
  ],
};
