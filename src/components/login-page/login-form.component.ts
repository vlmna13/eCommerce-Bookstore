import BaseComponent from '../../shared/base-component';
import { LoginButtonComponent } from './login-button.component';
import { InputFieldView } from '../../shared/input-field.view';
import { ToggleCheckboxComponent } from '../../shared/checkbox.component';
import { LoginFormService } from '../../service/login-page/login-form.service';
import './login-form.css';
import { FormHeaderView } from '../../shared/form-header.view';
import RegistrationLinkService from '../../service/login-page/registration-link.service';
import { APP_ROUTES } from '../../shared/enum';
import AppRouter from '../../shared/app-router';
import { loginUser } from '../../shared/commerce-tools/client-methods';
import User from '../../shared/commerce-tools/user';
import NavigationView from '../../view/main/header/navigation.view';
import { CommerceToolsClient } from '../../shared/commerce-tools/client-builder';
import { BasketService } from '../../service/basket-page/basket.service';

export class LoginFormComponent extends BaseComponent<'form'> {
  private emailInput: InputFieldView;
  private passwordInput: InputFieldView;
  private loginButton: LoginButtonComponent;
  private toggleCheckbox: ToggleCheckboxComponent;
  private loginHeader: FormHeaderView;

  constructor(parentNode: HTMLElement) {
    super({
      parentNode,
      tag: 'form',
      className: ['login-form'],
    });

    this.loginHeader = new FormHeaderView({
      title: 'Sign in',
      subtitle: 'If you don’t have an account register you can ',
      linkText: 'Register here!',
      linkHref: 'registration',
    });
    this.getNode().append(this.loginHeader.getNode());

    this.emailInput = new InputFieldView('Email', 'Enter your email', 'email');
    this.getNode().append(this.emailInput.getNode());

    this.passwordInput = new InputFieldView(
      'Password',
      'Enter your password',
      'password'
    );
    this.getNode().append(this.passwordInput.getNode());

    this.toggleCheckbox = new ToggleCheckboxComponent(
      this.getNode(),
      'Show password',
      () => this.togglePasswordVisibility()
    );
    this.getNode().append(this.toggleCheckbox.getNode());
    this.loginButton = new LoginButtonComponent(this.getNode());
    new LoginFormService(this.emailInput, this.passwordInput, this.loginButton);
    new RegistrationLinkService(this.loginHeader);
    this.getNode().addEventListener('submit', (event) => {
      void this.handleSubmit(event);
    });
  }

  private togglePasswordVisibility(): void {
    const passwordInputNode = this.passwordInput.getInputNode();
    const isChecked = this.toggleCheckbox.isChecked();
    passwordInputNode.setAttribute('type', isChecked ? 'text' : 'password');
  }

  private handleSubmit = async (event: Event): Promise<void> => {
    event.preventDefault();

    const email = this.emailInput.getInputNode().value.trim();
    const password = this.passwordInput.getInputNode().value.trim();

    try {
      const response = await loginUser({ email, password });

      if (!response || !response.body || !response.body.customer) {
        throw new Error('Invalid response from server');
      }
      const user = User.getInstance();
      user.createUser({
        email: response.body.customer.email,
        firstName: response.body.customer.firstName || '',
        lastName: response.body.customer.lastName || '',
        id: response.body.customer.id || '',
        isEmailVerified: response.body.customer.isEmailVerified || false,
        password: password,
        version: response.body.customer.version || 1,
        createdAt: response.body.customer.createdAt || '',
        lastModifiedAt: response.body.customer.lastModifiedAt || '',
        authenticationMode:
          response.body.customer.authenticationMode || 'Password',
        stores: response.body.customer.stores.map((store) => store.key || ''),
        addresses: response.body.customer.addresses.map((address) => ({
          id: address.id || '',
          streetName: address.streetName || '',
          city: address.city || '',
          postalCode: address.postalCode || '',
          country: address.country || '',
        })),
        birthday: response.body.customer.dateOfBirth || '',
      });

      console.log('User login successful!');
      CommerceToolsClient.getInstance().createAuthorizedClient(email, password);
      NavigationView.getInstance().toggleBtnsForAuthorizedUser(true);
      await BasketService.getCart(true);
      AppRouter.routeTo(APP_ROUTES.main);
    } catch (error) {
      this.handleLoginError(error);
    }
  };

  private handleLoginError(error: unknown): void {
    if (error instanceof Error) {
      if (error.message.includes('invalid')) {
        this.passwordInput.setError(
          'Invalid email or password. Please try again.'
        );
      } else {
        this.passwordInput.setError(
          'Something went wrong during login. Please try again later.'
        );
      }
    }
  }
}
