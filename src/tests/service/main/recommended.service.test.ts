import RecommendedService from '../../../service/main/recomended.service';
import { CommerceToolsClient } from '../../../shared/commerce-tools/client-builder';

describe('RecommendedService', () => {
  it('should return array of ProductProjection', async () => {
    CommerceToolsClient.getInstance().createAnonymousClient();

    const result = await RecommendedService.getRecommendedBooks();
    expect(result[0].id).toBeTruthy();
    expect(result[1].createdAt).toBeTruthy();
    expect(result[2].name).toBeTruthy();
  });
});
