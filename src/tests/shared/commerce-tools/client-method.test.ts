import { CommerceToolsClient } from '../../../shared/commerce-tools/client-builder';
import {
  getAllCategories,
  getProductsByCategory,
} from '../../../shared/commerce-tools/client-methods';

CommerceToolsClient.getInstance().createAnonymousClient();

const FICTION_CATEGORY_ID = '6a984ebb-f5a1-40e8-8c2e-9361597d42e6';
// const BOOK_ID = '502c730c-8e77-474d-b03e-b1e2dc2be52a';

describe('getAllCategories', () => {
  it('should return Category array', async () => {
    const result = await getAllCategories();
    expect(result[0].name['en-US']).toBe('fiction');
  });
});

describe('getProductsByCategory', () => {
  it('should return products in category', async () => {
    const result = await getProductsByCategory(FICTION_CATEGORY_ID);
    expect(result.length).toBeGreaterThan(10);
  });
});
