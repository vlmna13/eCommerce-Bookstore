import { describe, it, expect, afterEach } from 'vitest';
import BaseComponent from '../shared/base-component';

describe('BaseComponent', () => {
  afterEach(() => {
    document.body.textContent = '';
  });

  it('should properly create div element', () => {
    const component = new BaseComponent<'div'>({
      tag: 'div',
      className: [],
    });

    expect(component.getNode().tagName).toBe('DIV');
  });

  it('properly attaches class to element', () => {
    const component = new BaseComponent<'div'>({
      tag: 'div',
      className: ['header-logo'],
    });

    expect(component.getNode().className).toBe('header-logo');
  });

  it('properly assigns element to specified parent', () => {
    const parent = document.body;

    const component = new BaseComponent<'div'>({
      tag: 'div',
      className: ['header-logo'],
      parentNode: parent,
    });

    expect(component.getNode().parentElement).toBe(parent);
  });

  it('destroy method should remove the node from the DOM', () => {
    const parent = document.body;

    const component = new BaseComponent<'div'>({
      tag: 'div',
      className: ['header-logo'],
      parentNode: parent,
    });

    component.destroy();

    expect(component.getNode().parentElement).toBeNull();
  });
});
