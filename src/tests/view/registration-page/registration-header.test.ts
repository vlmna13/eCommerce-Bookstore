vi.mock('../../../components/main/header/logo.component', () => ({
  default: class {
    public logoView;

    constructor() {
      this.logoView = {
        getNode: (): HTMLDivElement => {
          const div = document.createElement('div');
          div.textContent = 'BOOKWORMS';
          return div;
        },
      };
    }
  },
}));

import HeaderView from '../../../view/registration-page/registration-header';

describe('RegistrationHeader', () => {
  const header = new HeaderView();

  it('should create header with logo', () => {
    expect(header.getNode().className).toBe('registration-header');
    expect(header.getNode().firstChild).toBeInstanceOf(HTMLDivElement);
    expect(header.getNode().firstChild?.textContent).toBe('BOOKWORMS');
  });
});
