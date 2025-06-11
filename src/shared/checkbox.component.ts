import BaseComponent from './base-component';

export class ToggleCheckboxComponent extends BaseComponent<'label'> {
  private checkbox: BaseComponent<'input'>;

  constructor(
    parentNode: HTMLElement,
    labelText: string,
    onChange: () => void
  ) {
    super({
      parentNode,
      tag: 'label',
      className: ['toggle-checkbox-label'],
    });

    this.checkbox = new BaseComponent<'input'>({
      parentNode: this.getNode(),
      tag: 'input',
      className: ['toggle-checkbox'],
      event: {
        type: 'change',
        callback: onChange,
      },
    });

    this.checkbox.getNode().setAttribute('type', 'checkbox');
    this.getNode().append(labelText);
  }

  public isChecked(): boolean {
    return this.checkbox.getNode().checked;
  }

  public setChecked(value: boolean): void {
    this.checkbox.getNode().checked = value;
  }

  public getCheckboxNode(): HTMLInputElement {
    return this.checkbox.getNode();
  }

  public setLabelText(text: string): void {
    const labelNode = this.getNode();
    const textNode = [...labelNode.childNodes].find(
      (node) => node.nodeType === Node.TEXT_NODE
    );

    if (textNode) {
      textNode.textContent = text;
    } else {
      labelNode.append(text);
    }
  }
}
