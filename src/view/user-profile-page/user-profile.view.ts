import BaseComponent from '../../shared/base-component';

export default class UserProfileView extends BaseComponent<'main'> {
  constructor() {
    super({
      tag: 'main',
      className: ['user-profile'],
    });
  }
}
