import type { TokenCache, TokenStore } from '@commercetools/ts-client';

export class TokenStoreManage implements TokenCache {
  private static instance: TokenStoreManage;

  private tokenStore: TokenStore = {
    token: '',
    expirationTime: 0,
  };

  private constructor() {}

  public static getInstance(): TokenStoreManage {
    if (!TokenStoreManage.instance) {
      TokenStoreManage.instance = new TokenStoreManage();
    }
    return TokenStoreManage.instance;
  }

  // получения токена
  public get(): TokenStore {
    return this.tokenStore;
  }

  // сохранения токена
  public set(tokenStore: TokenStore): void {
    console.log('Saving token:', tokenStore);
    this.tokenStore = tokenStore;
  }

  // сброс токена
  public removeTokenInfo(): void {
    this.tokenStore = {
      token: '',
      expirationTime: 0,
    };
  }
}
