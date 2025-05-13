import BaseComponent from './base-component';

export class ToggleCheckboxComponent extends BaseComponent<'div'> {
  private checkbox: BaseComponent<'input'>;
  private label: BaseComponent<'label'>;
  constructor(
    parentNode: HTMLElement,
    labelText: string,
    onChange: () => void
  ) {
    super({
      parentNode,
      tag: 'div',
      className: ['toggle-checkbox-container'],
    });

    this.label = new BaseComponent<'label'>({
      parentNode: this.getNode(),
      tag: 'label',
      className: ['toggle-checkbox-label'],
      content: labelText,
    });

    this.checkbox = new BaseComponent<'input'>({
      parentNode: this.label.getNode(),
      tag: 'input',
      className: ['toggle-checkbox'],
      event: {
        type: 'change',
        callback: onChange,
      },
    });

    this.checkbox.getNode().setAttribute('type', 'checkbox');
  }

  public isChecked(): boolean {
    return this.checkbox.getNode().checked;
  }

  public setLabelText(text: string): void {
    const labelNode = this.label.getNode();
    if (labelNode.lastChild) {
      labelNode.lastChild.textContent = text;
    }
  }
}
