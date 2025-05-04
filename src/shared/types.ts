export type componentProps<T extends keyof HTMLElementTagNameMap> = {
  parentNode?: HTMLElement;
  tag: T;
  className: string[];
  content?: string;
  event?: {
    type: keyof HTMLElementEventMap;
    callback: (event?: Event) => void;
  };
};
