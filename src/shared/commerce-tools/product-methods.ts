import { createApiBuilderFromCtpClient } from '@commercetools/platform-sdk';
import type {
  ProductProjection,
  Cart,
  LineItem,
} from '@commercetools/platform-sdk';
import { CommerceToolsClient } from './client-builder';
import { CartState } from './cart';
import { basketIndicator } from '../../view/main/header/basket-indicator.view';

export const BOOK_ID = 'b5187ceb-e5df-4598-89e2-9b22e236b638';

export const fetchProductByKey = async (
  productKey: string
): Promise<ProductProjection | undefined> => {
  try {
    const commerceToolsClient = CommerceToolsClient.getInstance();
    const client = commerceToolsClient.getClient();
    const apiRoot = createApiBuilderFromCtpClient(client).withProjectKey({
      projectKey: 'bookworms',
    });
    const response = await apiRoot
      .productProjections()
      .withKey({ key: productKey })
      .get()
      .execute();
    return response.body;
  } catch (error) {
    console.error('Error fetching product:', error);
    return undefined;
  }
};

export const createAnonymousCart = async (): Promise<Cart> => {
  try {
    const commerceToolsClient = CommerceToolsClient.getInstance();
    const client = commerceToolsClient.getClient();
    const apiRoot = createApiBuilderFromCtpClient(client).withProjectKey({
      projectKey: 'bookworms',
    });
    const response = await apiRoot
      .carts()
      .post({
        body: { currency: 'USD' },
      })
      .execute();
    console.log('Anonymous cart created:', response.body);
    // const cartState = CartState.getInstance();
    // cartState.setCartId(response.body.id);
    CartState.getInstance().setCart(response.body);

    return response.body;
  } catch (error) {
    console.error('Error creating anonymous cart:', error);
    throw new Error('Failed to create anonymous cart.');
  }
};

export const createAuthorizedCart = async (): Promise<Cart> => {
  try {
    const commerceToolsClient = CommerceToolsClient.getInstance();
    const client = commerceToolsClient.getClient();
    const apiRoot = createApiBuilderFromCtpClient(client).withProjectKey({
      projectKey: 'bookworms',
    });
    const response = await apiRoot
      .me()
      .carts()
      .post({
        body: { currency: 'USD' },
      })
      .execute();
    // const cartState = CartState.getInstance();
    // cartState.setCartId(response.body.id);
    CartState.getInstance().setCart(response.body);

    console.log('Authorized cart created:', response.body);
    return response.body;
  } catch (error) {
    console.log('Error creating authorized cart:', error);
    throw new Error('Failed to create authorized cart.');
  }
};

export const deleteCart = async (cartId: string): Promise<void> => {
  const cartState = CartState.getInstance();
  const cartVersion = cartState.getCartVersion();
  if (!cartId || cartVersion === undefined)
    throw new Error('Cart not initialized');
  const commerceToolsClient = CommerceToolsClient.getInstance();
  const client = commerceToolsClient.getClient();
  const apiRoot = createApiBuilderFromCtpClient(client).withProjectKey({
    projectKey: 'bookworms',
  });
  await apiRoot
    .carts()
    .withId({ ID: cartId })
    .delete({ queryArgs: { version: cartVersion } })
    .execute();
  cartState.clearCartId();
};

export const getAuthorizedCart = async (): Promise<Cart | null> => {
  const commerceToolsClient = CommerceToolsClient.getInstance();
  const client = commerceToolsClient.getClient();
  const apiRoot = createApiBuilderFromCtpClient(client).withProjectKey({
    projectKey: 'bookworms',
  });
  const cartState = CartState.getInstance();
  const cartId = cartState.getCartId();

  if (!cartId) {
    return null;
  }
  try {
    const response = await apiRoot.me().activeCart().get().execute();
    // cartState.setCartId(response.body.id);
    cartState.setCart(response.body);
    basketIndicator.updateIndicator(response.body.lineItems);
    return response.body;
  } catch (error) {
    console.log('Error fetching cart:', error);
    return null;
  }
};

export const addProductToCart = async (
  productId: string,
  quantity: number
): Promise<Cart> => {
  const commerceToolsClient = CommerceToolsClient.getInstance();
  const client = commerceToolsClient.getClient();
  const apiRoot = createApiBuilderFromCtpClient(client).withProjectKey({
    projectKey: 'bookworms',
  });

  const isLoggedIn = commerceToolsClient.isUserLoggedIn();
  let cart = isLoggedIn ? await getAuthorizedCart() : await getAnonymousCart();
  if (!cart) {
    console.log('No active cart found for user. Creating a new cart...');
    cart = isLoggedIn
      ? await createAuthorizedCart()
      : await createAnonymousCart();
  }

  const isProductInCart = cart.lineItems.some(
    (lineItem: LineItem) => lineItem.productId === productId
  );
  if (isProductInCart) {
    throw new Error('Product is already in the cart.');
  }

  try {
    const response = await apiRoot
      .carts()
      .withId({ ID: cart.id })
      .post({
        body: {
          version: cart.version,
          actions: [
            {
              action: 'addLineItem',
              productId: productId,
              quantity: quantity,
            },
          ],
        },
      })
      .execute();
    console.log('Product added to cart successfully:', response.body);
    basketIndicator.updateIndicator(response.body.lineItems);
    // const cartState = CartState.getInstance();
    // cartState.setCartId(response.body.id);
    CartState.getInstance().setCart(response.body);

    return response.body;
  } catch {
    throw new Error('Failed to add product to cart.');
  }
};

export const getAnonymousCart = async (): Promise<Cart | null> => {
  const commerceToolsClient = CommerceToolsClient.getInstance();
  const client = commerceToolsClient.getClient();
  const apiRoot = createApiBuilderFromCtpClient(client).withProjectKey({
    projectKey: 'bookworms',
  });
  const cartState = CartState.getInstance();
  const cartId = cartState.getCartId();

  if (!cartId) {
    return null;
  }
  try {
    const response = await apiRoot
      .carts()
      .withId({ ID: cartId })
      .get()
      .execute();
    cartState.setCart(response.body);
    basketIndicator.updateIndicator(response.body.lineItems);
    return response.body;
  } catch (error) {
    console.error('Error fetching cart by ID:', error);
    return null;
  }
};

export const isProductInCart = async (productId: string): Promise<boolean> => {
  const commerceToolsClient = CommerceToolsClient.getInstance();
  const isLoggedIn = commerceToolsClient.isUserLoggedIn();
  const cart = isLoggedIn
    ? await getAuthorizedCart()
    : await getAnonymousCart();

  if (!cart) {
    return false;
  }

  return cart.lineItems.some(
    (lineItem: LineItem) => lineItem.productId === productId
  );
};

export const removeProductFromCart = async (
  productId: string
): Promise<Cart> => {
  const commerceToolsClient = CommerceToolsClient.getInstance();
  const client = commerceToolsClient.getClient();
  const apiRoot = createApiBuilderFromCtpClient(client).withProjectKey({
    projectKey: 'bookworms',
  });

  const isLoggedIn = commerceToolsClient.isUserLoggedIn();
  const cart = isLoggedIn
    ? await getAuthorizedCart()
    : await getAnonymousCart();

  if (!cart) {
    throw new Error('No active cart found.');
  }

  const lineItem = cart.lineItems.find(
    (lineItem: LineItem) => lineItem.productId === productId
  );

  if (!lineItem) {
    throw new Error('Product not found in the cart.');
  }

  try {
    const response = await apiRoot
      .carts()
      .withId({ ID: cart.id })
      .post({
        body: {
          version: cart.version,
          actions: [
            {
              action: 'removeLineItem',
              lineItemId: lineItem.id,
            },
          ],
        },
      })
      .execute();
    console.log('Product removed from cart successfully:', response.body);
    // const cartState = CartState.getInstance();
    // cartState.setCartId(response.body.id);
    CartState.getInstance().setCart(response.body);
    basketIndicator.updateIndicator(response.body.lineItems);
    return response.body;
  } catch {
    throw new Error('Failed to remove product from cart.');
  }
};

export const changeLineItemQuantity = async (
  lineItemId: string,
  quantity: number
): Promise<Cart> => {
  try {
    const cartState = CartState.getInstance();
    const cartId = cartState.getCartId();
    const cartVersion = cartState.getCartVersion();
    if (!cartId || cartVersion === undefined) {
      throw new Error('Cart not initialized');
    }

    const commerceToolsClient = CommerceToolsClient.getInstance();
    const client = commerceToolsClient.getClient();
    const apiRoot = createApiBuilderFromCtpClient(client).withProjectKey({
      projectKey: 'bookworms',
    });

    const response = await apiRoot
      .carts()
      .withId({ ID: cartId })
      .post({
        body: {
          version: cartVersion,
          actions: [
            {
              action: 'changeLineItemQuantity',
              lineItemId,
              quantity,
            },
          ],
        },
      })
      .execute();

    // cartState.setCart(response.body);
    cartState.setCart(response.body);
    console.log('Line item quantity changed:', response.body);

    basketIndicator.updateIndicator(response.body.lineItems);
    return response.body;
  } catch (error) {
    console.error('Error changing line item quantity:', error);
    throw new Error('Failed to change line item quantity.');
  }
};
