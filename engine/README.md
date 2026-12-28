# Changed engine files

Evic Browser contains the Gecko engine, release 162.0. That engine is open source under the [Mozilla Public License 2.0](https://www.mozilla.org/MPL/2.0/), and its full source code is at <https://hg.mozilla.org/releases/mozilla-release>.

This folder holds the files of it that Evic Browser 0.9.0 changed. They stay under their own licence, which each file names where it has one.

- `toolkit` holds the changed files from `app/omni.ja`
- `browser` holds the changed files from `app/browser/omni.ja`
- [`licences.html`](licences.html) holds the licences of the engine and of the open-source parts in it

Changes that are not in these files:

- The pictures in `chrome/browser/content/branding` were replaced with Evic's logo
- The main program was renamed to `evic.exe`. In it, `xul.dll`, `mozglue.dll` and `notificationserver.dll`, the names of folders, registry keys and windows were changed. In those and other program files, the version details were changed, and in the programs the icon. Their code was not changed
- `app/browser/confused_fox.pdf` was replaced with a blank page

Evic's own interface is separate from the engine and is not open source.
