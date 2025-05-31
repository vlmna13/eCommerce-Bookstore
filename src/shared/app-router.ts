import ErrorPage from '../pages/error.page';
import { LoginPageComponent as LoginPage } from '../pages/login.page';
import MainPage from '../pages/main.page';
import RegistrationPage from '../pages/registration.page';
import UserProfilePage from '../pages/user-profile.page';
import User from './commerce-tools/user';
import { APP_ROUTES } from './enum';
import CatalogComponent from '../pages/catalog.page';
import HeaderView from '../view/main/header/header.view';
import ProductPage from '../pages/product.page';

type Routes = {
  '/main': MainPage;
  '/login': LoginPage;
  '/registration': RegistrationPage;
  '/catalog': CatalogComponent;
  '/user': UserProfilePage;
  '/404': ErrorPage;
};

type RouteKey = '/main' | '/login' | '/registration' | '/user' | '/catalog';

type Pages =
  | MainPage
  | LoginPage
  | RegistrationPage
  | ErrorPage
  | UserProfilePage
  | CatalogComponent
  | ProductPage;

export default class AppRouter {
  private static currentPage: Pages;
  private static routes: Routes = {
    '/main': new MainPage(),
    '/login': new LoginPage(),
    '/registration': new RegistrationPage(),
    '/user': new UserProfilePage(),
    '/catalog': new CatalogComponent(),
    '/404': new ErrorPage(),
  };

  constructor() {
    window.addEventListener('load', () => {
      AppRouter.route();
      HeaderView.showOnPageChange();
    });

    globalThis.addEventListener('hashchange', () => void AppRouter.route());
  }

  public static routeTo(route: APP_ROUTES): void {
    globalThis.location.hash = `/${route}`;
  }

  public static getCurrentRoute(hash: RouteKey): Pages {
    return this.routes[hash];
  }

  // private static async route(): Promise<void> {
  //   const hash = globalThis.location.hash.slice(1);
  //   const route = AppRouter.isRouteKey(hash)
  //     ? this.routes[hash]
  //     : this.routes['/404'];

  //   if (
  //     (User.getInstance().isAuthenticated() &&
  //       Object.is(route, this.routes['/login'])) ||
  //     (User.getInstance().isAuthenticated() &&
  //       Object.is(route, this.routes['/registration']))
  //   ) {
  //     history.back();
  //     console.log(
  //       'Logout from current user to proceed on Login/Registration page'
  //     );
  //     return;
  //   }

  //   if (this.currentPage) {
  //     this.currentPage.destroy();
  //   }
  //   this.currentPage = route;
  //   await this.currentPage.showPage();
  // }

  private static /* async*/ route(): /*Promise<*/ void /*>*/ {
    const hash = globalThis.location.hash.slice(1);
    let route: Pages;

    if (hash.startsWith('/product/')) {
      const productId = hash.split('/')[2];
      console.log(`Product ID: ${productId}`);
      route = new ProductPage(productId);
    } else if (hash.startsWith('/catalog')) {
      route = this.routes['/catalog'];
    } else if (AppRouter.isRouteKey(hash)) {
      route = this.routes[hash];
    } else {
      route = this.routes['/404'];
    }

    if (
      (User.getInstance().isAuthenticated() &&
        Object.is(route, this.routes['/login'])) ||
      (User.getInstance().isAuthenticated() &&
        Object.is(route, this.routes['/registration']))
    ) {
      history.back();
      console.log(
        'Logout from current user to proceed on Login/Registration page'
      );
      return;
    }

    if (
      !User.getInstance().isAuthenticated() &&
      Object.is(route, this.routes['/user'])
    ) {
      AppRouter.routeTo(APP_ROUTES.login);
    }

    if (this.currentPage) {
      this.currentPage.destroy();
    }
    this.currentPage = route;
    /*await */ this.currentPage.showPage();
  }

  private static isRouteKey(hashKey: string): hashKey is RouteKey {
    return [
      '/main',
      '/login',
      '/registration',
      '/user',
      '/catalog',
      '/product',
    ].includes(hashKey);
  }
}
