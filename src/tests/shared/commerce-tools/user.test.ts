import User from '../../../shared/commerce-tools/user';

describe('User', () => {
  const user = User.getInstance();

  it('getInstance() should return existing instance of User', () => {
    const newUser = User.getInstance();
    expect(user).toBe(newUser);
  });

  it('createUser(data) should update user information', () => {
    user.createUser({
      email: 'example@example.com',
      firstName: 'Mjod',
      lastName: '',
      id: 'cool-kid-id',
      isEmailVerified: true,
      password: 'secret',
      version: 1,
      createdAt: '24.12.2024',
      lastModifiedAt: '24.12.2024',
      authenticationMode: 'simple',
      stores: ['book-shop'],
      birthday: '2000-01-01',
      addresses: [
        {
          id: 'some-id',
          streetName: 'Goofy',
          city: 'Boocity',
          postalCode: '123456',
          country: 'Slovakia',
        },
      ],
    });

    expect(user.email).toBe('example@example.com');
    expect(user.version).toBe(1);
    expect(user.isEmailVerified).toBeTruthy();
    expect(user.id).toBe('cool-kid-id');
  });

  it('clearUser() should reset all properties', () => {
    user.clearUser();

    expect(user.email).toBeNull();
    expect(user.isEmailVerified).toBeFalsy();
    expect(user.stores.length).toBe(0);
    expect(user.password).toBeNull();
  });
});
