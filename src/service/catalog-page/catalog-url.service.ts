export type UrlChangeCallback = () => void;

export default class CatalogUrlService {
  public static getHash(): string {
    return globalThis.location.hash;
  }

  public static setHash(hash: string): void {
    globalThis.location.hash = hash;
  }

  public static addHashChangeListener(callback: UrlChangeCallback): void {
    globalThis.addEventListener('hashchange', callback);
  }

  public static removeHashChangeListener(callback: UrlChangeCallback): void {
    globalThis.removeEventListener('hashchange', callback);
  }

  public static parseCatalogUrl(hash: string): string[] {
    const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    return parts[0] === 'catalog' ? parts.slice(1) : parts;
  }

  public static buildCatalogHash(slugs: string[]): string {
    return `/catalog${slugs.length > 0 ? '/' + slugs.join('/') : ''}`;
  }
}
