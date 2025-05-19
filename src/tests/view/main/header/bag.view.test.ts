import BagView from '../../../../view/main/header/bag.view';

describe('BagView', () => {
  const bagView = new BagView();

  it('should create svg element with correct class and attributes', () => {
    expect(bagView.getNode()).toBeInstanceOf(SVGElement);
    expect(bagView.getNode().classList.contains('bag')).toBeTruthy();
  });

  it('setColor sets color of svg element', () => {
    bagView.setColor('green');
    expect(bagView.getNode().getAttribute('fill')).toBe('green');
  });

  it('destroy method should remove element from DOM', () => {
    document.body.append(bagView.getNode());
    expect(bagView.getNode().parentElement).toBe(document.body);
    bagView.destroy();
    expect(bagView.getNode().parentElement).toBeFalsy();
  });
});
