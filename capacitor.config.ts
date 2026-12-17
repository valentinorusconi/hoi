import type { CapacitorConfig } from '@capacitor/cli'

// The iOS and Android apps wrap the production build in `dist/`: the same app as the website,
// with everything inside, no server and no service worker (see src/native.ts).
const config: CapacitorConfig = {
  appId: 'io.github.valentinorusconi.hoi',
  appName: 'Hoi',
  webDir: 'dist',
  backgroundColor: '#ffffff',
  ios: {
    // The web view runs edge to edge; the app's CSS keeps clear of the notch and home indicator.
    contentInset: 'never',
  },
  plugins: {
    SystemBars: {
      // Android: correct safe-area values also on older web views.
      insetsHandling: 'css',
      initialViewportFitValueHint: 'cover',
    },
    SplashScreen: {
      // Shown until the app has drawn its first screen (src/main.tsx), at most 8 seconds.
      launchAutoHide: false,
      launchShowDuration: 8000,
      launchFadeOutDuration: 200,
      backgroundColor: '#E4553F',
      showSpinner: false,
      androidScaleType: 'CENTER_CROP',
      splashFullScreen: false,
      splashImmersive: false,
    },
    LocalNotifications: {
      smallIcon: 'ic_stat_hoi',
      iconColor: '#E4553F',
    },
  },
}

export default config
