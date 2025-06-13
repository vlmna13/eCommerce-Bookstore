import {
  type Cart,
  type ClientResponse,
  createApiBuilderFromCtpClient,
} from '@commercetools/platform-sdk';
import { CommerceToolsClient } from './client-builder';
import { CartState } from './cart';

const ONLY_EXISISTING_DISCOUNT_CODE_ID = '8b8514c6-65a5-4269-baf4-67676b76fe73';

export default async function applyCodeToCart(
  code: string
): Promise<ClientResponse<Cart>> {
  const commerceToolsClient = CommerceToolsClient.getInstance();
  const client = commerceToolsClient.getClient();
  const apiRoot = createApiBuilderFromCtpClient(client).withProjectKey({
    projectKey: 'bookworms',
  });

  const cart = await apiRoot
    .carts()
    .withId({ ID: CartState.getInstance().getCartId() || '' })
    .get()
    .execute();

  return apiRoot
    .carts()
    .withId({ ID: CartState.getInstance().getCartId() || '' })
    .post({
      body: {
        version: cart.body.version,
        actions: [
          {
            action: 'addDiscountCode',
            code: code,
          },
        ],
      },
    })
    .execute();
}

export async function deleteCodeFromCart(
  code: string = ONLY_EXISISTING_DISCOUNT_CODE_ID
): Promise<ClientResponse<Cart>> {
  const commerceToolsClient = CommerceToolsClient.getInstance();
  const client = commerceToolsClient.getClient();
  const apiRoot = createApiBuilderFromCtpClient(client).withProjectKey({
    projectKey: 'bookworms',
  });

  const cart = await apiRoot
    .carts()
    .withId({ ID: CartState.getInstance().getCartId() || '' })
    .get()
    .execute();

  return apiRoot
    .carts()
    .withId({ ID: CartState.getInstance().getCartId() || '' })
    .post({
      body: {
        version: cart.body.version,
        actions: [
          {
            action: 'removeDiscountCode',
            discountCode: {
              typeId: 'discount-code',
              id: code,
            },
          },
        ],
      },
    })
    .execute();
}
