import BaseComponent from './base-component';

type FormHeaderProps = {
  title: string;
  subtitle: string;
  linkText: string;
  linkHref: string;
};

export class FormHeaderView extends BaseComponent<'div'> {
  private link: BaseComponent<'a'>;
  constructor(props: FormHeaderProps) {
    super({
      tag: 'div',
      className: ['content-form'],
    });

    const title = new BaseComponent<'h1'>({
      tag: 'h1',
      className: ['form-title'],
      content: props.title,
    });
    const subtitle = new BaseComponent<'p'>({
      tag: 'p',
      className: ['form-subtitle'],
      content: props.subtitle,
    });

    this.link = new BaseComponent<'a'>({
      tag: 'a',
      className: ['form-link'],
      content: props.linkText,
    });
    this.link.getNode().setAttribute('href', props.linkHref);

    this.getNode().append(title.getNode(), subtitle.getNode());
    subtitle.getNode().append(this.link.getNode());
  }

  public getLink(): BaseComponent<'a'> {
    return this.link;
  }
}
