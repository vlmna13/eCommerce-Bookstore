import BaseComponent from '../../shared/base-component';

export class InputFieldView extends BaseComponent<'div'> {
  private inputView: BaseComponent<'input'>;
  private errorView: BaseComponent<'span'>;
  constructor(label: string, placeholder: string, type: string) {
    super({
      tag: 'div',
      className: ['form-field'],
    });

    const labelView = new BaseComponent<'label'>({
      tag: 'label',
      className: ['form-label'],
      content: label,
    });

    this.inputView = new BaseComponent<'input'>({
      tag: 'input',
      className: ['form-input'],
    });
    this.inputView.getNode().type = type;
    this.inputView.getNode().placeholder = placeholder;

    this.errorView = new BaseComponent<'span'>({
      tag: 'span',
      className: ['error-message'],
    });
    this.errorView.getNode().style.display = 'none';

    this.getNode().append(
      labelView.getNode(),
      this.inputView.getNode(),
      this.errorView.getNode()
    );
  }

  public setError(message: string | null): void {
    if (message) {
      this.errorView.getNode().textContent = message;
      this.errorView.getNode().style.display = 'block';
    } else {
      this.errorView.getNode().textContent = '';
      this.errorView.getNode().style.display = 'none';
    }
  }

  public onInput(callback: (value: string) => void): void {
    this.inputView.getNode().addEventListener('input', () => {
      callback(this.inputView.getNode().value);
    });
  }

  public getInputNode(): HTMLInputElement {
    return this.inputView.getNode();
  }
}
