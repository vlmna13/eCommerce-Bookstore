type ProductData = {
  title: string;
  author: string;
  year: string;
  numberPages: string;
  description: string;
  images: string[];
  price: number;
  discountPrice: number;
};
export default class DetailedProductDataComponent {
  public static getProductData(): ProductData {
    return {
      title: 'Awesome Product',
      author: 'Author: Awesome author',
      year: 'Year of publication: Awesome year of publication',
      numberPages: 'Number of pages: Awesome number of pages',
      description: 'This is an awesome product.',
      images: [
        'https://www.amd.by/image/cachewebp/catalog/products_new/4181/2340165/6683f3c78d131-500x500.webp',
        'https://www.amd.by/image/cachewebp/catalog/products_new/4181/2340418/6683f0d5d651f-500x500.webp',
        'https://www.amd.by/image/cachewebp/catalog/products_new/4181/2341224/6683e96a71a18-500x500.webp',
        'https://www.amd.by/image/cachewebp/catalog/products_new/4181/2340187/6683f385e72ad-500x500.webp',
      ],
      price: 100,
      discountPrice: 80,
    };
  }
}
