import type BaseComponent from '../../shared/base-component.ts';

export class LoginErrorHandlingService {
  public static setErrorMessage(
    component: BaseComponent<'input'>,
    errorComponent: BaseComponent<'p'>,
    message: string
  ): void {
    errorComponent.getNode().textContent = message;
    const inputNode = component.getNode();
    inputNode.classList.add('input-error');
  }

  public static clearErrorMessage(
    component: BaseComponent<'input'>,
    errorComponent: BaseComponent<'p'>
  ): void {
    errorComponent.getNode().textContent = '';
    const inputNode = component.getNode();
    inputNode.classList.remove('input-error');
  }
}
