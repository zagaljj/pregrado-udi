// Social profile + Instagram feed widget settings.
// This is the ONLY place the owner edits to enable the Instagram feed.
// Provider-specific logic lives in src/lib/instagramWidget.js.

export const INSTAGRAM_HANDLE = '@udibolivia';
export const INSTAGRAM_PROFILE_URL = 'https://www.instagram.com/udibolivia/';

// ASSUMPTION: the exact embed markup of the provider (Elfsight primary,
// Behold as fallback) has NOT been verified against its official docs, so
// nothing is hardcoded here. While any of the three fields below is empty the
// widget is "unconfigured": no third-party script is injected and the news
// section shows only the "Seguinos en Instagram" card linking to the profile.
//
// To enable the widget:
//   1. Create the Instagram feed widget in the provider dashboard
//      (Elfsight: elfsight.com -> Instagram Feed -> @udibolivia).
//   2. Copy the values from the provider's official install snippet:
//        scriptUrl  -> the <script src="..."> URL   (verify against provider docs)
//        embedClass -> the class of the container <div> (Elfsight: the
//                      "elfsight-app-<id>" class)
//        embedId    -> the widget/app ID from the same snippet
//   3. Paste them below. No other file needs to change.
//
// Elfsight free plan: 200 views/month; over the cap the widget is deactivated
// and the fallback card is shown automatically.
export const INSTAGRAM_WIDGET = {
  provider: 'elfsight', // 'elfsight' | 'behold' (informational)
  scriptUrl: 'https://static.elfsight.com/platform/platform.js',
  embedClass: 'elfsight-app-df238567-e9cc-4fc7-8164-fd278b5da134',
  embedId: 'df238567-e9cc-4fc7-8164-fd278b5da134',
};
