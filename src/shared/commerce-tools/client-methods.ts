import { isErrorResponse } from '../is-error-response';
import { CommerceToolsClient } from './client-builder';
import {
  type Category,
  type ClientResponse,
  type CustomerSignInResult,
  type ProductProjection,
  createApiBuilderFromCtpClient,
} from '@commercetools/platform-sdk';
// import { TokenStoreManage } from './token-store';
import UserProfileView from '../../view/user-profile-page/user-profile.view';
import User from './user';

// export const registerUser = async (userData: {
//   email: string;
//   password: string;
//   firstName: string;
//   lastName: string;
//   dateOfBirth: string;
//   addresses: {
//     streetName: string;
//     city: string;
//     postalCode: string;
//     country: string;
//   }[];
//   defaultShippingAddress: number;
//   defaultBillingAddress: number;
// }): Promise<ClientResponse<CustomerSignInResult>> => {
//   try {
//     const body = {
//       email: userData.email,
//       password: userData.password,
//       firstName: userData.firstName,
//       lastName: userData.lastName,
//       dateOfBirth: userData.dateOfBirth,
//       addresses: userData.addresses,
//       defaultShippingAddress: userData.defaultShippingAddress,
//       defaultBillingAddress: userData.defaultBillingAddress,
//     };
//     const commerceToolsClient = CommerceToolsClient.getInstance();
//     const client = commerceToolsClient.getClient();
//     const apiRoot = createApiBuilderFromCtpClient(client).withProjectKey({
//       projectKey: 'bookworms',
//     });
//     const response = await apiRoot.me().signup().post({ body }).execute();

//     console.log('User registered successfully:', response.body);

//     TokenStoreManage.getInstance().set({ token: '', expirationTime: 0 });

//     const loginResponse = await loginUser({
//       email: userData.email,
//       password: userData.password,
//     });

//     return loginResponse;
//   } catch (error: unknown) {
//     if (isErrorResponse(error) && Array.isArray(error.body.errors)) {
//       const emailExistsError = error.body.errors.find(
//         (error) => error.code === 'DuplicateField' && error.field === 'email'
//       );
//       if (emailExistsError) {
//         throw new Error('email already exists');
//       }
//       const validationError = error.body.errors.find(
//         (error) => error.code === 'InvalidField'
//       );
//       if (validationError) {
//         throw new Error('validation error');
//       }
//     }
//     throw new Error('server error');
//   }
// };

// export const loginUser = async (userData: {
//   email: string;
//   password: string;
// }): Promise<ClientResponse<CustomerSignInResult>> => {
//   try {
//     const commerceToolsClient = CommerceToolsClient.getInstance();
//     const client = commerceToolsClient.getClient();
//     const apiRoot = createApiBuilderFromCtpClient(client).withProjectKey({
//       projectKey: 'bookworms',
//     });
//     const response = await apiRoot
//       .me()
//       .login()
//       .post({
//         body: {
//           email: userData.email,
//           password: userData.password,
//         },
//       })
//       .execute();
//     UserProfileView.getInstance().updateUserPage(response.body.customer);
//     return response;
//   } catch (error: unknown) {
//     if (isErrorResponse(error) && Array.isArray(error.body.errors)) {
//       const invalidCredentialsError = error.body.errors.find(
//         (error) => error.code === 'InvalidCredentials'
//       );
//       if (invalidCredentialsError) {
//         throw new Error('invalid email or password');
//       }
//     }
//     throw new Error(
//       'Something went wrong during login. Please try again later.'
//     );
//   }
// };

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
    // 1. регистрация пользователя
    const commerceToolsClient = CommerceToolsClient.getInstance();
    const client = commerceToolsClient.getClient();
    const apiRoot = createApiBuilderFromCtpClient(client).withProjectKey({
      projectKey: 'bookworms',
    });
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
    const response = await apiRoot.me().signup().post({ body }).execute();
    console.log('User registered successfully:', response.body);
    await CommerceToolsClient.getInstance().createAnonymousClient();

    // 2. теперь логиним пользователя
    const loginResponse = await loginUser({
      email: userData.email,
      password: userData.password,
    });

    // 3. создаём авторизованный клиент и корзину
    await CommerceToolsClient.getInstance().createAuthorizedClient(
      userData.email,
      userData.password
    );

    // 4. сохраняем пользователя локально
    const customer = loginResponse.body.customer;
    User.getInstance().createUser({
      email: customer.email,
      firstName: customer.firstName || '',
      lastName: customer.lastName || '',
      id: customer.id,
      isEmailVerified: customer.isEmailVerified,
      password: userData.password,
      version: customer.version,
      createdAt: customer.createdAt,
      lastModifiedAt: customer.lastModifiedAt,
      authenticationMode: customer.authenticationMode,
      stores: customer.stores?.map((store) => store.key || '') || [],
      addresses:
        customer.addresses?.map((address) => ({
          id: address.id || '',
          streetName: address.streetName || '',
          city: address.city || '',
          postalCode: address.postalCode || '',
          country: address.country || '',
        })) || [],
      birthday: customer.dateOfBirth || '',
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
