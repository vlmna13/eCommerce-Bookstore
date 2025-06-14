import { CommerceToolsClient } from '../../../shared/commerce-tools/client-builder';
import {
  createAnonymousCart,
  createAuthorizedCart,
  fetchProductByKey,
  getAnonymousCart,
  getAuthorizedCart,
  isProductInCart,
} from '../../../shared/commerce-tools/product-methods';
CommerceToolsClient.getInstance().createAnonymousClient();

const PRODUCT_ID = 'b24195bf-a446-44d9-a283-da37960930a8';

describe('fetchProductByKey', () => {
  it('should return data by provided key', async () => {
    const result = await fetchProductByKey('atomic_habits');
    expect(result?.name['en-US']).toBe('Atomic Habits');
  });
});

describe('createAnonymousCart/getAnonymousCart', () => {
  it('should create and return anonymous cart data', async () => {
    const result = await createAnonymousCart();
    expect(result.version).toBeTruthy();
    const existingCart = await getAnonymousCart();
    expect(existingCart?.id).toBe(result.id);
  });
});

describe('createAuthorizedCart/getAuthorizedCart', async () => {
  const result = await createAuthorizedCart();
  it('should create and return authotized cart', async () => {
    expect(result.version).toBeTruthy();
    const existing = await getAuthorizedCart();
    expect(existing?.id).toBe(result.id);
  });
});

describe('isProductInCart', () => {
  it('should return boolean representing existence of product in cart', async () => {
    const result = await isProductInCart(PRODUCT_ID);
    expect(result).toBeFalsy();
  });
});
