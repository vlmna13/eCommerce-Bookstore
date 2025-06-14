import BaseComponent from '../../shared/base-component';
import './about.style.css';

export type DeveloperData = {
  name: string;
  role: string;
  gitHub: string;
  biography: string;
  quote: string;
  books: string[];
  img: string;
};

export class DeveloperView extends BaseComponent<'div'> {
  constructor(data: DeveloperData) {
    super({
      tag: 'div',
      className: ['developer-wrapper'],
    });

    const img = new BaseComponent<'img'>({
      tag: 'img',
      className: ['developer-img'],
    });
    img.getNode().setAttribute('src', data.img);
    img.getNode().setAttribute('alt', data.name);

    const name = new BaseComponent<'h2'>({
      tag: 'h2',
      className: ['developer-name'],
      content: data.name,
    });

    const infoList = new BaseComponent<'ul'>({
      tag: 'ul',
      className: ['developer-info-list'],
    });

    infoList
      .getNode()
      .append(
        DeveloperView.createRoleLi(data.role),
        DeveloperView.createGitHubLi(data.gitHub),
        DeveloperView.createBioLi(data.biography),
        DeveloperView.createQuoteLi(data.quote),
        DeveloperView.createBooksLi(data.books)
      );

    this.getNode().append(img.getNode(), name.getNode(), infoList.getNode());
  }

  public static createRoleLi(role: string): HTMLLIElement {
    const li = new BaseComponent<'li'>({
      tag: 'li',
      className: ['developer-info-item'],
    });
    const title = new BaseComponent<'span'>({
      tag: 'span',
      className: ['developer-info-title'],
      content: 'role: ',
    });
    const value = new BaseComponent<'span'>({
      tag: 'span',
      className: ['developer-role'],
      content: role,
    });
    li.getNode().append(title.getNode(), value.getNode());
    return li.getNode();
  }

  public static createGitHubLi(gitHub: string): HTMLLIElement {
    const li = new BaseComponent<'li'>({
      tag: 'li',
      className: ['developer-info-item'],
    });
    const title = new BaseComponent<'span'>({
      tag: 'span',
      className: ['developer-info-title'],
      content: 'gitHub: ',
    });
    const link = new BaseComponent<'a'>({
      tag: 'a',
      className: ['developer-github'],
      content: gitHub,
    });
    link.getNode().setAttribute('href', gitHub);
    link.getNode().setAttribute('target', '_blank');
    li.getNode().append(title.getNode(), link.getNode());
    return li.getNode();
  }

  public static createBioLi(biography: string): HTMLLIElement {
    const li = new BaseComponent<'li'>({
      tag: 'li',
      className: ['developer-info-item'],
    });
    const title = new BaseComponent<'span'>({
      tag: 'span',
      className: ['developer-info-title'],
      content: 'biography: ',
    });
    const value = new BaseComponent<'span'>({
      tag: 'span',
      className: ['developer-biography'],
      content: biography,
    });
    li.getNode().append(title.getNode(), value.getNode());
    return li.getNode();
  }

  public static createQuoteLi(quote: string): HTMLLIElement {
    const li = new BaseComponent<'li'>({
      tag: 'li',
      className: ['developer-info-item'],
    });
    const title = new BaseComponent<'span'>({
      tag: 'span',
      className: ['developer-info-title'],
      content: 'quote: ',
    });
    const value = new BaseComponent<'blockquote'>({
      tag: 'blockquote',
      className: ['developer-quote'],
      content: quote,
    });
    li.getNode().append(title.getNode(), value.getNode());
    return li.getNode();
  }

  public static createBooksLi(books: string[]): HTMLLIElement {
    const li = new BaseComponent<'li'>({
      tag: 'li',
      className: ['developer-info-item'],
    });
    const title = new BaseComponent<'span'>({
      tag: 'span',
      className: ['developer-info-title'],
      content: 'books: ',
    });
    const booksList = new BaseComponent<'ul'>({
      tag: 'ul',
      className: ['developer-books-list'],
    });
    books.forEach((book) => {
      const bookLi = new BaseComponent<'li'>({
        tag: 'li',
        className: ['developer-book-item'],
        content: book,
      });
      booksList.getNode().append(bookLi.getNode());
    });
    li.getNode().append(title.getNode(), booksList.getNode());
    return li.getNode();
  }
}
