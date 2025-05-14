import type { FormHeaderView } from '../../shared/form-header.view';

export default class LoginLinkService {
  constructor(link: FormHeaderView) {
    const linkNode = link.getLink().getNode();

    linkNode.addEventListener('click', (event) => {
      event.preventDefault();
      console.log('route to Login Page');
    });
  }
}
