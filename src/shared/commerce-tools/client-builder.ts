import {
  type Client,
  ClientBuilder,
  type AuthMiddlewareOptions,
  type HttpMiddlewareOptions,
} from '@commercetools/ts-client';

import {
  CTP_PROJECT_KEY,
  CTP_CLIENT_ID,
  CTP_CLIENT_SECRET,
  CTP_AUTH_URL,
  CTP_API_URL,
  CTP_SCOPES,
} from './api';
export class CommerceToolsClient {
  private static instance: CommerceToolsClient;
  private client: Client | null = null;
  private isLoggedIn: boolean = false;

  private constructor() {}

  public static getInstance(): CommerceToolsClient {
    if (!CommerceToolsClient.instance) {
      CommerceToolsClient.instance = new CommerceToolsClient();
    }
    return CommerceToolsClient.instance;
  }

  public createAnonymousClient(): void {
    const scopesArray = CTP_SCOPES.split(' ');

    const authMiddlewareOptions: AuthMiddlewareOptions = {
      host: CTP_AUTH_URL,
      projectKey: CTP_PROJECT_KEY,
      credentials: {
        clientId: CTP_CLIENT_ID,
        clientSecret: CTP_CLIENT_SECRET,
      },
      scopes: scopesArray,
      httpClient: fetch,
    };

    const httpMiddlewareOptions: HttpMiddlewareOptions = {
      host: CTP_API_URL,
      httpClient: fetch,
    };

    this.client = new ClientBuilder()
      .withProjectKey(CTP_PROJECT_KEY)
      .withAnonymousSessionFlow(authMiddlewareOptions)
      .withHttpMiddleware(httpMiddlewareOptions)
      .withLoggerMiddleware()
      .build();
    this.isLoggedIn = false;
    console.log('Anonymous client created:', this.client);
  }

  public createAuthorizedClient(email: string, password: string): void {
    this.client = new ClientBuilder()
      .withPasswordFlow({
        host: CTP_AUTH_URL,
        projectKey: CTP_PROJECT_KEY,
        credentials: {
          clientId: CTP_CLIENT_ID,
          clientSecret: CTP_CLIENT_SECRET,
          user: {
            username: email,
            password: password,
          },
        },
        scopes: CTP_SCOPES.split(' '),
      })
      .withHttpMiddleware({
        host: CTP_API_URL,
        httpClient: fetch,
      })
      .withLoggerMiddleware()
      .build();
    this.isLoggedIn = true;
    console.log('Authorized client created:', this.client);
  }

  public getClient(): Client {
    if (!this.client) {
      throw new Error(
        'Client is not initialized. Please create a client first.'
      );
    }
    return this.client;
  }

  public isUserLoggedIn(): boolean {
    return this.isLoggedIn;
  }
}
