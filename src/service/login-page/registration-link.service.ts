import type { FormHeaderView } from '../../shared/form-header.view';

export default class RegistrationLinkService {
  constructor(link: FormHeaderView) {
    const linkNode = link.getLink().getNode();

    linkNode.addEventListener('click', (event) => {
      event.preventDefault();
      console.log('route to Registration Page');
    });
  }
}
