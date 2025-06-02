import BaseComponent from '../../shared/base-component';
import UserBirthDateView from './user-birth-date.view';
import UserFirstNameView from './user-first-name.view';
import UserLastNameView from './user-last-name.view';

export default class PersonalInfoView extends BaseComponent<'section'> {
  public userFirstName: UserFirstNameView;
  public userLastName: UserLastNameView;
  public userBirthDate: UserBirthDateView;

  constructor(parent: HTMLElement) {
    super({
      parentNode: parent,
      tag: 'section',
      className: ['personal-info-section'],
      content: 'Personal Information',
    });

    this.userFirstName = new UserFirstNameView(this.getNode());
    this.userLastName = new UserLastNameView(this.getNode());
    this.userBirthDate = new UserBirthDateView(this.getNode());
  }

  public updateFirstName(firstName: string): void {
    this.userFirstName.userName.getNode().textContent = firstName;
  }

  public updateLastName(lastName: string): void {
    this.userLastName.userName.getNode().textContent = lastName;
  }

  public updateBirthDate(birthDate: string): void {
    this.userBirthDate.userName.getNode().textContent = birthDate;
  }
}
