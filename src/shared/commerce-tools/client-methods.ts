import { isErrorResponse } from '../is-error-response';
import { CommerceToolsClient } from './client-builder';
import {
  type Category,
  type ClientResponse,
  type CustomerSignInResult,
  type ProductProjection,
  createApiBuilderFromCtpClient,
} from '@commercetools/platform-sdk';
import { TokenStoreManage } from './token-store';
import UserProfileView from '../../view/user-profile-page/user-profile.view';

export const registerUser = async (userData: {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  addresses: {
    streetName: string;
    city: string;
    postalCode: string;
    country: string;
  }[];
  defaultShippingAddress: number;
  defaultBillingAddress: number;
}): Promise<ClientResponse<CustomerSignInResult>> => {
  try {
    const body = {
      email: userData.email,
      password: userData.password,
      firstName: userData.firstName,
      lastName: userData.lastName,
      dateOfBirth: userData.dateOfBirth,
      addresses: userData.addresses,
      defaultShippingAddress: userData.defaultShippingAddress,
      defaultBillingAddress: userData.defaultBillingAddress,
    };
    const commerceToolsClient = CommerceToolsClient.getInstance();
    const client = commerceToolsClient.getClient();
    const apiRoot = createApiBuilderFromCtpClient(client).withProjectKey({
      projectKey: 'bookworms',
    });
    const response = await apiRoot.me().signup().post({ body }).execute();

    console.log('User registered successfully:', response.body);

    TokenStoreManage.getInstance().set({ token: '', expirationTime: 0 });

    const loginResponse = await loginUser({
      email: userData.email,
      password: userData.password,
    });

    return loginResponse;
  } catch (error: unknown) {
    if (isErrorResponse(error) && Array.isArray(error.body.errors)) {
      const emailExistsError = error.body.errors.find(
        (error) => error.code === 'DuplicateField' && error.field === 'email'
      );
      if (emailExistsError) {
        throw new Error('email already exists');
      }
      const validationError = error.body.errors.find(
        (error) => error.code === 'InvalidField'
      );
      if (validationError) {
        throw new Error('validation error');
      }
    }
    throw new Error('server error');
  }
};

export const loginUser = async (userData: {
  email: string;
  password: string;
}): Promise<ClientResponse<CustomerSignInResult>> => {
  try {
    const commerceToolsClient = CommerceToolsClient.getInstance();
    const client = commerceToolsClient.getClient();
    const apiRoot = createApiBuilderFromCtpClient(client).withProjectKey({
      projectKey: 'bookworms',
    });
    const response = await apiRoot
      .me()
      .login()
      .post({
        body: {
          email: userData.email,
          password: userData.password,
        },
      })
      .execute();

    console.log('User login successful!', response.body);
    UserProfileView.getInstance().updateUserPage(response.body.customer);
    return response;
  } catch (error: unknown) {
    if (isErrorResponse(error) && Array.isArray(error.body.errors)) {
      const invalidCredentialsError = error.body.errors.find(
        (error) => error.code === 'InvalidCredentials'
      );
      if (invalidCredentialsError) {
        throw new Error('invalid email or password');
      }
    }
    throw new Error(
      'Something went wrong during login. Please try again later.'
    );
  }
};

export const getAllCategories = async (): Promise<Category[]> => {
  const commerceToolsClient = CommerceToolsClient.getInstance();
  const client = commerceToolsClient.getClient();
  const apiRoot = createApiBuilderFromCtpClient(client).withProjectKey({
    projectKey: 'bookworms',
  });

  const response = await apiRoot.categories().get().execute();
  return response.body.results;
};

export const getProductsByCategory = async (
  categoryId: string
): Promise<ProductProjection[]> => {
  const commerceToolsClient = CommerceToolsClient.getInstance();
  const client = commerceToolsClient.getClient();
  const apiRoot = createApiBuilderFromCtpClient(client).withProjectKey({
    projectKey: 'bookworms',
  });

  const response = await apiRoot
    .productProjections()
    .search()
    .get({
      queryArgs: {
        filter: [`categories.id:"${categoryId}"`],
        limit: 100,
      },
    })
    .execute();
  return response.body.results;
};

export const getRandomProducts = async (
  count = 4
): Promise<ProductProjection[]> => {
  const commerceToolsClient = CommerceToolsClient.getInstance();
  const client = commerceToolsClient.getClient();
  const apiRoot = createApiBuilderFromCtpClient(client).withProjectKey({
    projectKey: 'bookworms',
  });

  const response = await apiRoot.productProjections().get({}).execute();

  const products = response.body.results;
  const shuffled = products.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};
