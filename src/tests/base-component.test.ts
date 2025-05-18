import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import BaseComponent from '../shared/base-component';

describe('BaseComponent', () => {
  let parentElement: HTMLElement;

  beforeEach(() => {
    parentElement = document.createElement('div');
    document.body.append(parentElement);
  });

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
});
