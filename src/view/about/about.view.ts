import BaseComponent from '../../shared/base-component';
import { developers } from './information';
import { DeveloperView } from './developer.view';
import { TeamInteractionView } from './team-interaction.view';
import { FooterView } from './footer.view';
import './about.style.css';

export class AboutView extends BaseComponent<'main'> {
  constructor() {
    super({
      tag: 'main',
      className: ['main-wrapper'],
    });

    const title = new BaseComponent<'h1'>({
      tag: 'h1',
      className: ['about-title'],
      content: 'About Us',
    });

    const teamInteraction = new TeamInteractionView();

    const developersWrapper = new BaseComponent<'div'>({
      tag: 'div',
      className: ['developers-wrapper'],
    });

    developers.forEach((developer) => {
      const developerView = new DeveloperView(developer);
      developersWrapper.getNode().append(developerView.getNode());
    });

    const footer = new FooterView();

    this.getNode().append(
      title.getNode(),
      teamInteraction.getNode(),
      developersWrapper.getNode(),
      footer.getNode()
    );
  }
}
