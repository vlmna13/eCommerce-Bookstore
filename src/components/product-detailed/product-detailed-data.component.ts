import { fetchProductById } from '../../shared/commerce-tools/product-methods';

export type ProductData = {
  title: string;
  author: string;
  year: string;
  numberPages: string;
  description: string;
  images: string[];
  price: number;
  discountPrice: number;
};

type Attribute = {
  name: string;
  value: string | number;
};
export default class DetailedProductDataComponent {
  public static async getProduct(
    productId: string
  ): Promise<ProductData | undefined> {
    try {
      const product = await fetchProductById(productId);
      if (product) {
        console.log('Product data:', product);
        const title = product.name['en-US'];
        const description = product.description?.['en-US'];
        const attributes: Attribute[] | undefined =
          product.masterVariant.attributes;
        const year = attributes?.find(
          (attribute) => attribute.name === 'year'
        )?.value;
        const author = attributes?.find(
          (attribute) => attribute.name === 'author'
        )?.value;
        const numberPages = attributes?.find(
          (attribute) => attribute.name === 'pages'
        )?.value;
        let price = product.masterVariant.prices?.[0]?.value.centAmount;
        let discountPrice = 0;
        if (price) {
          price = price / 100;
          discountPrice = price * 0.84;
        }
        const images = product.masterVariant.images?.map((image) => image.url);
        return description && images && price
          ? {
              title,
              author: `Author: ${author}`,
              year: `Year of publication: ${year}`,
              numberPages: `Number of pages: ${numberPages}`,
              description: `Description: ${description}`,
              images,
              price,
              discountPrice,
            }
          : undefined;
      }
    } catch (error) {
      console.error('Error fetching product data:', error);
    }
  }
}
