import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.orca.restaurantpos',
  appName: 'ORCA POS',
  webDir: 'www',
  server: {
    // Loads the existing ORCA POS website inside the native app.
    url: 'https://demorestaurant.orcanxt.com/',
    cleartext: false,
    allowNavigation: [
      'demorestaurant.orcanxt.com',
      '*.orcanxt.com'
    ]
  },
  ios: {
    contentInset: 'automatic'
  }
};

export default config;
