/**
 * `weight-loss-v5-populate` middleware
 */

import type { Core } from '@strapi/strapi';
import { populate } from '../../populate-components';

export default (config, { strapi }: { strapi: Core.Strapi }) => {
    // Add your own logic here.
    return async (ctx, next) => {
        ctx.query.populate = populate;
        await next();
    };
};
