const modules = require("./stripes.modules");
const extra = require("./stripes.extra");
const { merge } = require('lodash');

module.exports = {
  okapi: {
    'url': 'https://folio-dev-api.stanford.edu',
    'uiUrl': 'https://folio-dev.stanford.edu',
    'authnUrl': 'https://keycloak-folio-dev.stanford.edu',
  },
  config: {
    isEureka: true,
    hasAllPerms: false,
    welcomeMessage: 'FOLIO DEV Sunflower CSP 11 - Stanford University',
    platformName: 'FOLIO DEV Sunflower CSP 11',
    helpUrl: 'https://sites.google.com/stanford.edu/folio-training-central/help',
    idleSessionWarningSeconds: 60,
    tenantOptions: {sul: {name: "sul", clientId: "sul-application"}},
    aboutInstallDate: '2026-12-01',
    aboutInstallMessage: 'Eureka Dev Sunflower CSP 11',
    isSingleTenant: true,
    enableEcsRequests: false,
    rtr: {
      idleSessionTTL: '1h',
      idleModalTTL: '30s',
    },
    logCategories: 'core,path,action,xhr',
    logPrefix: '--',
    maxUnpagedResourceCount: 2000,
    showPerms: false,
    preserveConsole: true,
    useSecureTokens: true,
  },
  modules: merge({}, modules, extra),
  branding: {
    logo: {
      src: './tenant-assets/logo.png',
      alt: 'Stanford University',
    },
    favicon: {
      src: './tenant-assets/stanford-favicon.png',
    },
    // Applied as an inline style on the MainNav <header> by stripes-core
    // (MainNav.js). Replaces the former tenant-assets/MainNav.css override,
    // whose only functional content was this one colour.
    style: {
      mainNav: {
        backgroundColor: 'rgb(21, 96, 189)',
      },
    },
  }
};
