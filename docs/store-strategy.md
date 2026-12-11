# New build or improve the existing app, and what happens to the old one

Facts checked on 11 December 2026
- No source code of the existing app is available to this project. Without source, the existing app cannot be edited.
- Existing listings: iOS "Dermarite" (bundle `com.dermarite.dermarite`, version 4.2.7, last updated May 2022) and Android (package `com.dermarite.android`, last updated August 2023), both under DermaRite Industries accounts.
- Apple (App Store Connect help): an app transfer keeps reviews and ratings, users continue to receive updates, and the bundle ID stays. The Account Holder starts the transfer. Removing an app needs the Account Holder or Admin role, and it must first be removed from the App Store in all countries; after removal the app name is lost and a bundle ID with an uploaded build cannot be reused.
- Google (Play Console help): after unpublishing, existing users can still use the app and receive updates, and new users cannot find it. An update must use the same package name and be signed with the same signature. An app transfer moves users, statistics, ratings and reviews.

Recommendation
1. Build new code (one codebase for iPhone, iPad, Android and web), in the design language of dermaritemedical.com. The current app's structure (selection guide, product catalogue, contact) is kept; its code is not.
2. Preferred release path: publish the new build as an update to the two existing listings. Users of the old app receive the new one as a normal update and nothing has to be removed. This needs: a role on (or transfer of) the Apple and Google accounts that hold the listings, and for Android the original signing key or Play App Signing on that listing.
3. Fallback if the accounts or the Android key cannot be reached: publish as a new app under an account Sion controls, and have the holder of the old accounts take the old listings down. Only the account holder can do that; it cannot be done from outside.

Not verified
- Who can sign in to the DermaRite Industries store accounts today.
- Whether the Android listing uses Play App Signing.
