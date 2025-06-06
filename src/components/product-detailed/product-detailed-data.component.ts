import { fetchProductByKey } from '../../shared/commerce-tools/product-methods';

export type ProductData = {
  productId: string;
  title: string;
  author: string;
  year: string;
  numberPages: string;
  description: string;
  images: string[];
  price: number | undefined;
  discountPrice: number | undefined;
};

type Attribute = {
  name: string;
  value: string | number;
};
export default class DetailedProductDataComponent {
  public static async getProduct(
    productKey: string
  ): Promise<ProductData | undefined> {
    try {
      const product = await fetchProductByKey(productKey);
      if (product) {
        console.log('Product data:', product);
        const productId = product.id;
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
        let discountPrice =
          product.masterVariant.prices?.[0]?.discounted?.value.centAmount;
        if (price) {
          price = price / 100;
        }
        if (discountPrice) {
          discountPrice = discountPrice / 100;
        }
        const images = product.masterVariant.images?.map((image) => image.url);
        return description && images
          ? {
              productId,
              title,
              author: `Author: ${author}`,
              year: `Year of publication: ${year}`,
              numberPages: `Number of pages: ${numberPages}`,
              description: `Description: ${description}`,
              images,
              price: price || undefined,
              discountPrice: discountPrice || undefined,
            }
          : undefined;
      }
    } catch (error) {
      console.error('Error fetching product data:', error);
    }
  }
}
