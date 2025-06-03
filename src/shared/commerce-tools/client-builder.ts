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
import { createApiBuilderFromCtpClient } from '@commercetools/platform-sdk';

export class CommerceToolsClient {
  private static instance: CommerceToolsClient;
  private client: Client | null = null;

  private constructor() {}

  public static getInstance(): CommerceToolsClient {
    if (!CommerceToolsClient.instance) {
      CommerceToolsClient.instance = new CommerceToolsClient();
    }
    return CommerceToolsClient.instance;
  }

  public async createAnonymousClient(): Promise<void> {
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

    console.log('Anonymous client created:', this.client);
    try {
      const apiRoot = createApiBuilderFromCtpClient(this.client).withProjectKey(
        {
          projectKey: CTP_PROJECT_KEY,
        }
      );
      const response = await apiRoot
        .carts()
        .post({
          body: { currency: 'USD' },
        })
        .execute();
      console.log('Anonymous cart created:', response.body);
    } catch (error) {
      console.error('Error creating anonymous cart:', error);
    }
  }

  public async createAuthorizedClient(
    email: string,
    password: string
  ): Promise<void> {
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

    console.log('Authorized client created:', this.client);
    try {
      const apiRoot = createApiBuilderFromCtpClient(this.client).withProjectKey(
        {
          projectKey: CTP_PROJECT_KEY,
        }
      );
      const response = await apiRoot
        .me()
        .carts()
        .post({
          body: { currency: 'USD' },
        })
        .execute();
      console.log('User cart created:', response.body);
    } catch (error) {
      console.error('Error creating user cart:', error);
    }
  }

  public getClient(): Client {
    if (!this.client) {
      throw new Error(
        'Client is not initialized. Please create a client first.'
      );
    }
    return this.client;
  }
}
