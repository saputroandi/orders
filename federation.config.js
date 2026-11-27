const { withNativeFederation, shareAll } = require('@angular-architects/native-federation/config');

module.exports = withNativeFederation({
  name: 'orders',

  // Hanya yang di-expose yang bisa dimuat shell; path relatif terhadap folder project ini.
  exposes: {
    './Routes': './src/app/remote.routes.ts',
    './Widget': './src/app/widget/orders-widget.component.ts',
  },

  // Harus identik dengan shell, kalau tidak strictVersion akan menolak.
  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
  },

  skip: ['rxjs/ajax', 'rxjs/fetch', 'rxjs/testing', 'rxjs/webSocket'],

  features: { ignoreUnusedDeps: true },
});
