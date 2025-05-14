import type LogoView from '../../../view/main/header/logo.view';

export default class LogoService {
  constructor(logo: LogoView) {
    logo
      .getNode()
      .addEventListener('click', () => console.log('route to main page'));
  }
}
