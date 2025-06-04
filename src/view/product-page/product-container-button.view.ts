import { AddButtonService } from '../../service/product-page/add-button.service';
import BaseComponent from '../../shared/base-component';
import { AddButtonView } from './product-add-button.view';
import { RemoveButtonView } from './product-remove-button.view';

export class ButtonContainerView extends BaseComponent<'div'> {
  private addButton: AddButtonView;
  private removeButton: RemoveButtonView;

  constructor(productId: string) {
    super({
      tag: 'div',
      className: ['button-container'],
    });

    this.addButton = new AddButtonView(productId);
    new AddButtonService(this.addButton);
    this.removeButton = new RemoveButtonView(productId);
    this.render();
  }
  private render(): void {
    this.getNode().append(
      this.addButton.getNode(),
      this.removeButton.getNode()
    );
  }
}
