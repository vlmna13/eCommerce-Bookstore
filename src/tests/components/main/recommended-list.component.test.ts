import RecommendedListComponent from '../../../components/main/recommended-list.component';

describe('RecommendedListComponent', () => {
  const component = new RecommendedListComponent();

  it('should have view of component', () => {
    expect(component.view.getNode()).toBeInstanceOf(HTMLElement);
    expect(
      component.view.getNode().classList.contains('main-page')
    ).toBeTruthy();
  });
});
