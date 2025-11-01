import type { StrapiApp } from '@strapi/strapi/admin';

export default {
  config: {
    locales: [
      'pt-BR'
    ],
    defaultLocale: 'pt-BR',
  },
  bootstrap(app: StrapiApp) {
    console.log(app);
  },
};
