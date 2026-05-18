/**
 * weight-loss-v5 router
 */

import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::weight-loss-v5.weight-loss-v5', {
  config: {
    find: {
      middlewares: ['api::weight-loss-v5.weight-loss-v5-populate'],
    }
  }
});
