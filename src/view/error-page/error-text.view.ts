import BaseComponent from '../../shared/base-component';

const ERROR_TEXT = `You've stumbled into a plot hole—a place where unfinished drafts, abandoned ideas, and lost bookmarks wander forever between the shelves. Even our most determined bookworms haven't mapped these edges of the store. Let's return!`;

export default class ErrorTextView extends BaseComponent<'div'> {
  constructor(container: HTMLDivElement) {
    super({
      tag: 'div',
      className: ['error-txt'],
      content: ERROR_TEXT,
      parentNode: container,
    });
  }
}
