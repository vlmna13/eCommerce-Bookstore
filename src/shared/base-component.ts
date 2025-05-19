import type { componentProps } from './types';

export default class BaseComponent<T extends keyof HTMLElementTagNameMap> {
  private node: HTMLElementTagNameMap[T];

  constructor(props: componentProps<T>) {
    const element = document.createElement(props.tag);
    props.className.forEach((className) => {
      element.classList.add(className);
    });
    element.textContent = props.content || '';

    this.node = element;

    if (props.parentNode) {
      props.parentNode.append(this.node);
    }

    if (props.event) {
      this.node.addEventListener(props.event.type, props.event.callback);
    }
  }

  public destroy(): void {
    this.node.remove();
  }

  public getNode(): HTMLElementTagNameMap[T] {
    return this.node;
  }
}
