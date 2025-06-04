import { createApiBuilderFromCtpClient } from '@commercetools/platform-sdk';
import type {
  ProductProjection,
  Cart,
  LineItem,
} from '@commercetools/platform-sdk';
import { CommerceToolsClient } from './client-builder';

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

export const getCart = async (): Promise<Cart | null> => {
  const commerceToolsClient = CommerceToolsClient.getInstance();
  const client = commerceToolsClient.getClient();
  const apiRoot = createApiBuilderFromCtpClient(client).withProjectKey({
    projectKey: 'bookworms',
  });

  try {
    const response = await apiRoot.me().activeCart().get().execute();
    console.log('Cart fetched successfully:', response.body);
    return response.body;
  } catch (error) {
    console.error('Error fetching cart:', error);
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

  const cart = await getCart();

  if (!cart) {
    throw new Error('No active cart found. Please create a cart first.');
  }

  const isProductInCart = cart.lineItems.some(
    (lineItem: LineItem) => lineItem.productId === productId
  );

  if (isProductInCart) {
    console.log('Product is already in the cart.');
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
    return response.body;
  } catch (error) {
    console.error('Error adding product to cart:', error);
    throw new Error('Failed to add product to cart.');
  }
};
