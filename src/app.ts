import AppRouter from './shared/app-router';
import { CommerceToolsClient } from './shared/commerce-tools/client-builder';

export default class App {
  constructor() {
    new AppRouter();
    const commerceToolsClient = CommerceToolsClient.getInstance();
    commerceToolsClient.createAnonymousClient();
  }
}
