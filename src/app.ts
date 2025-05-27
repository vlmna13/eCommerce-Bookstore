import AppRouter from './shared/app-router';
import { CommerceToolsClient } from './shared/commerce-tools/client-builder';

export default class App {
  constructor() {
    const commerceToolsClient = CommerceToolsClient.getInstance();
    commerceToolsClient.createAnonymousClient();
    new AppRouter();
  }
}
