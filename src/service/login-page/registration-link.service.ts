import AppRouter from '../../shared/app-router';
import { APP_ROUTES } from '../../shared/enum';
import type { FormHeaderView } from '../../shared/form-header.view';

export default class RegistrationLinkService {
  constructor(link: FormHeaderView) {
    const linkNode = link.getLink().getNode();

    linkNode.addEventListener('click', (event) => {
      event.preventDefault();
      AppRouter.routeTo(APP_ROUTES.registration);
    });
  }
}
