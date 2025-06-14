import BaseComponent from '../../shared/base-component';
import type { ProductProjection } from '@commercetools/platform-sdk';
import './recomended.style.css';

type Review = { author: string; text: string };
type Recommendation = { author: string; quote: string; reviews: Review[] };

const RECOMMENDATIONS: Record<string, Recommendation> = {
  pride_prejudice: {
    author: 'Alina',
    quote: 'I would have forgiven him his pride, had he not wounded mine...',
    reviews: [
      {
        author: 'Dzmitry',
        text: "Honestly, I haven't read it and this is the first time I've heard of it",
      },
      { author: 'Natalia', text: 'Great book, I like it too' },
    ],
  },
  the_wind_up_bird_chronicle: {
    author: 'Dmitry',
    quote: "I don't understand anything, but it's very interesting",
    reviews: [
      { author: 'Natalia', text: "Haven't heard of it, need to check it out" },
      {
        author: 'Alina',
        text: "I've read the reviews, will read it when no one is watching",
      },
    ],
  },
  the_count_of_monte_cristo: {
    author: 'Natalia',
    quote:
      'A gripping story about resilience, justice, and the search for meaning in life.',
    reviews: [
      { author: 'Dmitry', text: 'Good choice' },
      { author: 'Alina', text: 'My favorite book about injustice' },
    ],
  },
};

export default class RecommendedCardView extends BaseComponent<'div'> {
  constructor(product: ProductProjection) {
    super({ tag: 'div', className: ['recommended-card'] });

    // Картинка книги
    const imageUrl = product.masterVariant.images?.[0]?.url ?? '';
    const img = new BaseComponent<'img'>({
      tag: 'img',
      className: ['recommended-image'],
    });
    img.getNode().src = imageUrl;
    img.getNode().alt = product.name?.['en-US'] ?? 'Book cover';

    const title = new BaseComponent({
      tag: 'h3',
      className: ['recommended-title'],
      content: product.name?.['en-US'],
    });

    let author = '';
    const authorAttribute = product.masterVariant.attributes?.find(
      (attribute) => attribute.name === 'author'
    );
    if (authorAttribute && typeof authorAttribute.value === 'string') {
      author = authorAttribute.value;
    }
    const authorDiv = new BaseComponent({
      tag: 'div',
      className: ['recommended-author'],
      content: author,
    });

    const desc = new BaseComponent({
      tag: 'p',
      className: ['recommended-description'],
      content: product.description?.['en-US'] || '',
    });
    this.getNode().append(
      img.getNode(),
      title.getNode(),
      authorDiv.getNode(),
      desc.getNode()
    );

    const key = product.key;
    const recommendation = key ? RECOMMENDATIONS[key] : undefined;
    if (recommendation) {
      const recTitle = new BaseComponent({
        tag: 'div',
        className: ['recommended-by'],
      });
      const recommender = new BaseComponent({
        tag: 'span',
        className: ['recommender'],
        content: recommendation.author,
      });
      recTitle.getNode().append('Recommended by ');
      recTitle.getNode().append(recommender.getNode());
      const quote = new BaseComponent({
        tag: 'div',
        className: ['recommended-quote'],
        content: `“${recommendation.quote}”`,
      });
      const recBlock = new BaseComponent({
        tag: 'div',
        className: ['recommended-block'],
      });
      recBlock.getNode().append(recTitle.getNode(), quote.getNode());

      this.getNode().append(recBlock.getNode());
      const reviewsBlock = new BaseComponent({
        tag: 'div',
        className: ['recommended-reviews'],
      });
      recommendation.reviews.forEach((r) => {
        const reviewLine = new BaseComponent({
          tag: 'div',
          className: ['recommended-review'],
        });
        const reviewer = new BaseComponent({
          tag: 'span',
          className: ['reviewer'],
          content: r.author + ':',
        });
        const reviewText = new BaseComponent({
          tag: 'span',
          className: ['review-text'],
          content: ' ' + r.text,
        });
        reviewLine.getNode().append(reviewer.getNode(), reviewText.getNode());
        reviewsBlock.getNode().append(reviewLine.getNode());
      });
      this.getNode().append(reviewsBlock.getNode());
    }

    this.getNode().style.cursor = 'pointer';
    this.getNode().addEventListener('click', () => {
      if (product.key) {
        globalThis.location.hash = `/product/${product.key}`;
      }
    });
  }
}
