# ORCA POS iOS wrapper

This project is a starter Capacitor wrapper that opens the existing ORCA Restaurant POS website:

https://demorestaurant.orcanxt.com/

## Important

- This is a **starter project**, not a finished or signed iOS app.
- It does not contain ORCA website source code, login credentials, customer data, or payment data.
- The current website is loaded remotely inside the native app.
- The iOS project must be generated and built on macOS with Xcode.
- TestFlight distribution requires an Apple Developer Program membership and App Store Connect setup.
- Before distribution, confirm with the ORCA website developer that embedding the site in a native WebView is permitted and test login, printing, camera, notifications, payments, popups, downloads, and session handling.

## Requirements

- Node.js 20 or later
- macOS with Xcode for iOS build and signing
- Apple Developer account for TestFlight distribution

## Setup

```bash
npm install
npx cap add ios
npx cap sync ios
npx cap open ios
```

In Xcode:
1. Select the `App` target.
2. Set a unique Bundle Identifier if `com.orca.restaurantpos` is already taken.
3. Select your Apple Developer Team under Signing & Capabilities.
4. Build and test on a real iPhone.
5. Archive and upload to App Store Connect for TestFlight.

## Windows note

You can edit this project and keep it in GitHub from Windows 11. Windows cannot run Xcode or produce a signed iOS IPA. The iOS generation, signing, archive, and TestFlight upload steps require access to a Mac (local or cloud Mac).

## App icon

The ORCA logo image should be added as the iOS AppIcon asset in Xcode after generating the iOS project. Use the supplied ORCA artwork as a reference and prepare the required icon sizes; do not use a screenshot with black bars as the final icon.
