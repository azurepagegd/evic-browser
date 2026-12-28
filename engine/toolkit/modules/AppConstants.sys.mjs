/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this file,
 * You can obtain one at http://mozilla.org/MPL/2.0/. */

/**
 * AppConstants is a set of immutable constants that are defined at build time.
 * These should not depend on any other JavaScript module.
 */
export var AppConstants = Object.freeze({
  // See this wiki page for more details about channel specific build
  // defines: https://wiki.mozilla.org/Platform/Channel-specific_build_defines
  NIGHTLY_BUILD: false,

  RELEASE_OR_BETA: true,

  IS_ESR: false,

  ACCESSIBILITY: true,

  // Official corresponds, roughly, to whether this build is performed
  // on Mozilla's continuous integration infrastructure. You should
  // disable developer-only functionality when this flag is set.
  MOZILLA_OFFICIAL: true,

  MOZ_OFFICIAL_BRANDING: true,

  BUILT_BY_MOZILLA:
//@line 34 "$SRCDIR/toolkit/modules/AppConstants.sys.mjs"
  false,
//@line 36 "$SRCDIR/toolkit/modules/AppConstants.sys.mjs"

  MOZ_DEV_EDITION: false,

  MOZ_SERVICES_SYNC: true,

  MOZ_DATA_REPORTING: true,

  MOZ_SANDBOX: true,

  MOZ_TELEMETRY_REPORTING:
//@line 47 "$SRCDIR/toolkit/modules/AppConstants.sys.mjs"
  true,
//@line 51 "$SRCDIR/toolkit/modules/AppConstants.sys.mjs"

  MOZ_UPDATER: true,

  MOZ_WEBRTC: true,

  MOZ_WIDGET_GTK:
//@line 60 "$SRCDIR/toolkit/modules/AppConstants.sys.mjs"
  false,
//@line 62 "$SRCDIR/toolkit/modules/AppConstants.sys.mjs"

  MOZ_WMF_CDM: true,

  XP_UNIX:
//@line 69 "$SRCDIR/toolkit/modules/AppConstants.sys.mjs"
  false,
//@line 71 "$SRCDIR/toolkit/modules/AppConstants.sys.mjs"

// NOTE! XP_LINUX has to go after MOZ_WIDGET_ANDROID otherwise Android
// builds will be misidentified as linux.
  platform:
//@line 78 "$SRCDIR/toolkit/modules/AppConstants.sys.mjs"
  "win",
//@line 90 "$SRCDIR/toolkit/modules/AppConstants.sys.mjs"

// Most of our frontend code assumes that any desktop Unix platform
// is "linux". Add the distinction for code that needs it.
  unixstyle:
//@line 105 "$SRCDIR/toolkit/modules/AppConstants.sys.mjs"
    "other",
//@line 107 "$SRCDIR/toolkit/modules/AppConstants.sys.mjs"

  isPlatformAndVersionAtLeast(platform, version) {
    let platformVersion = Services.sysinfo.getProperty("version");
    return platform == this.platform &&
           Services.vc.compare(platformVersion, version) >= 0;
  },

  isPlatformAndVersionAtMost(platform, version) {
    let platformVersion = Services.sysinfo.getProperty("version");
    return platform == this.platform &&
           Services.vc.compare(platformVersion, version) <= 0;
  },

  MOZ_CRASHREPORTER: true,

  MOZ_NORMANDY: true,

  MOZ_MAINTENANCE_SERVICE: true,

  MOZ_BACKGROUNDTASKS: true,

  MOZ_UPDATE_AGENT: true,

  MOZ_BITS_DOWNLOAD: true,

  DEBUG: false,

  ASAN: false,

  ASAN_REPORTER: false,

  TSAN: false,

  MOZ_SYSTEM_NSS: false,

  MOZ_PLACES: true,

  MOZ_REQUIRE_SIGNING: true,

  MOZ_UNSIGNED_APP_SCOPE: false,

  MOZ_UNSIGNED_SYSTEM_SCOPE: false,

  MOZ_ALLOW_ADDON_SIDELOAD: false,

  MOZ_WEBEXT_WEBIDL_ENABLED: false,

  MOZ_GECKOVIEW_HISTORY: false,

  DLL_PREFIX: "",
  DLL_SUFFIX: ".dll",

  MOZ_APP_NAME: "firefox",
  MOZ_APP_BASENAME: "Evic",
  // N.b.: you almost certainly want brandShortName/brand-short-name:
  // MOZ_APP_DISPLAYNAME should only be used for static user-visible
  // fields (e.g., DLL properties, Mac Bundle name, or similar).
  MOZ_APP_DISPLAYNAME_DO_NOT_USE: "Firefox",
  MOZ_APP_VERSION: "162.0",
  MOZ_APP_VERSION_DISPLAY: "162.0",
  MOZ_BACKGROUNDTASK_ACTIVATABLE_CLASS_ID:
    "Mozilla.MsixComServer.BackgroundTaskHost",
  MOZ_BUILDID: "20261202184225",
  MOZ_BUILD_APP: "browser",
  MOZ_MACBUNDLE_ID: "",
  MOZ_MACBUNDLE_NAME: "",
  MOZ_UPDATE_CHANNEL: "release",
  MOZ_WIDGET_TOOLKIT: "windows",

  DEBUG_JS_MODULES: "",

  MOZ_BING_API_CLIENTID: "no-bing-api-clientid",
  MOZ_BING_API_KEY: "none",
//@line 183 "$SRCDIR/toolkit/modules/AppConstants.sys.mjs"
  MOZ_GOOGLE_SAFEBROWSING_API_KEY: "none",
  MOZ_MOZILLA_API_KEY: "none",

  BROWSER_CHROME_URL: "chrome://browser/content/browser.xhtml",

  OMNIJAR_NAME: "omni.ja",

  // URL to the hg revision this was built from (e.g.
  // "https://hg.mozilla.org/mozilla-central/rev/6256ec9113c1")
  // On unofficial builds, this is an empty string.
//@line 196 "$SRCDIR/toolkit/modules/AppConstants.sys.mjs"
  SOURCE_REVISION_URL: "https://hg.mozilla.org/releases/mozilla-release/rev/5edea51bc9616b29e820e8c724a5b003c1db90c1",

  HAVE_USR_LIB64_DIR:
//@line 202 "$SRCDIR/toolkit/modules/AppConstants.sys.mjs"
    false,
//@line 204 "$SRCDIR/toolkit/modules/AppConstants.sys.mjs"

  HAVE_SHELL_SERVICE: true,

  MOZ_CODE_COVERAGE: false,

  TELEMETRY_PING_FORMAT_VERSION: 4,

  ENABLE_WEBDRIVER: true,

  REMOTE_SETTINGS_SERVER_URLS:
//@line 217 "$SRCDIR/toolkit/modules/AppConstants.sys.mjs"
    [ "https://firefox.settings.services.mozilla.com/v2" ],
//@line 219 "$SRCDIR/toolkit/modules/AppConstants.sys.mjs"

  REMOTE_SETTINGS_VERIFY_SIGNATURE:
//@line 224 "$SRCDIR/toolkit/modules/AppConstants.sys.mjs"
    true,
//@line 226 "$SRCDIR/toolkit/modules/AppConstants.sys.mjs"

  REMOTE_SETTINGS_DEFAULT_BUCKET:
//@line 231 "$SRCDIR/toolkit/modules/AppConstants.sys.mjs"
    "main",
//@line 233 "$SRCDIR/toolkit/modules/AppConstants.sys.mjs"

  MOZ_GLEAN_ANDROID: false,

  MOZ_JXL: true,

//@line 254 "$SRCDIR/toolkit/modules/AppConstants.sys.mjs"

  MOZ_SYSTEM_POLICIES: true,

  MOZ_SELECTABLE_PROFILES: true,

  MOZ_ENTERPRISE: false,

  SQLITE_LIBRARY_FILENAME:
//@line 263 "$SRCDIR/toolkit/modules/AppConstants.sys.mjs"
  "nss3.dll",
//@line 267 "$SRCDIR/toolkit/modules/AppConstants.sys.mjs"

  MOZ_GECKOVIEW:
//@line 272 "$SRCDIR/toolkit/modules/AppConstants.sys.mjs"
    false,
//@line 274 "$SRCDIR/toolkit/modules/AppConstants.sys.mjs"

  USE_LIBZ_RS: true,

  MOZ_DIAGNOSTIC_ASSERT_ENABLED: false,

  MOZ_PUSH_NOTIFICATION_HELPER: true,
});
