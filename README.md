<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="images/logo-light.svg">
    <img src="images/logo-dark.svg" alt="Evic Browser logo" width="240">
  </picture>
</p>

# Evic Browser

A calm, light web browser for Windows.

- Tabs you are not using shut down by themselves, so Evic stays light
- Ad, tracker and cookie pop-up blocking is built in
- Runs most extensions made for Chrome
- Websites stay silent until you click on them
- Brings your things over from your other browsers

## Download

Get `Evic-Browser-setup.exe` from the [latest release](https://github.com/azurepagegd/evic-browser/releases/latest). Evic then updates itself.

Windows may say that the publisher is unknown, because the installer is not signed yet. Only download Evic from this page.

## Moving from another browser

Open Settings, Import. Pick a browser on your computer, choose what you want and press Import. It is all read on your computer and sent nowhere.

| | Chrome, Edge, Brave, Opera, Vivaldi | Firefox, Zen, LibreWolf, Waterfox |
|---|---|---|
| Bookmarks and history | Yes | Yes |
| Open tabs | Yes | Yes |
| Name and address | Yes | Yes |
| Extensions | Yes, Evic asks about each one | Yes, Evic asks about each one |
| Settings | Yes | Yes |
| Cookies, which keep you signed in | No, these browsers lock them | Yes |

Passwords come over with a file that you save from the other browser. The Import page shows you how. Payment cards cannot be brought over.

## Signing in to Google

Google does not allow signing in from Evic yet. You may see "This browser or app may not be secure". That is Google's decision, and nothing is wrong with your account.

- **If you have Firefox, Zen, LibreWolf or Waterfox:** sign in to Google there and close it. Then open Evic's Settings, Import, and bring over its cookies. This also signs you in to the other websites you use there. Google may ask you to sign in again later.
- **If you have Chrome, Edge or Brave:** they lock their sign-ins, so those cannot be brought over. Your bookmarks, history and the rest of the list above do come over.
- **Without a Google account:** YouTube and Google Search work without signing in, but Gmail and Google Drive do not. Many websites also let you sign in with an email address and password instead of the Google button.

## Good to know

- [Privacy policy](PRIVACY.md)
- [Changed engine files](engine)
- Questions and problems: notazurerl@evicmail.com

Evic Browser is not open source. This page holds its releases, and the open-source files that it changed. © 2026 Evic. All rights reserved.
It contains open-source parts, which keep their own licences. See [Licences.txt](Licences.txt), which is also in Evic's program folder, and [all licences](engine/licences.html).
