import BaseComponent from '../../shared/base-component';

export enum TeamInteractionText {
  Dmitry = 'Dzmitry was involved in organization, meetings, task distribution and testing.',
  Natalya = 'Natalia is an excellent bug finder and writer of good code.',
  Alina = 'Alina was involved in requests for Commercetools and generated bugs.',
  Conclusion = 'In conclusion, we worked well together, and each of us contributed to the project in our own way.',
}

export class TeamInteractionView extends BaseComponent<'div'> {
  constructor() {
    super({
      tag: 'div',
      className: ['team-interaction'],
    });

    const list = new BaseComponent<'ul'>({
      tag: 'ul',
      className: ['team-interaction-list'],
    });

    const items = [
      TeamInteractionText.Dmitry,
      TeamInteractionText.Natalya,
      TeamInteractionText.Alina,
      TeamInteractionText.Conclusion,
    ];

    items.forEach((text) => {
      const li = new BaseComponent<'li'>({
        tag: 'li',
        className: ['team-interaction-item'],
        content: text,
      });
      list.getNode().append(li.getNode());
    });

    this.getNode().append(list.getNode());
  }
}
