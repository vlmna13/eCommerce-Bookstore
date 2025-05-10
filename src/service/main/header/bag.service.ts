import type BagView from '../../../view/main/header/bag.view';

export default class BagService {
  constructor(bagView: BagView) {
    bagView
      .getNode()
      .addEventListener('click', () => console.log('route to Basket Page'));
  }
}
