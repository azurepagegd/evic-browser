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

## Preview

<p align="center">
  <img src="images/1-welcome.png" alt="Evic Browser welcome screen" width="800">
</p>

<p align="center">
  <img src="images/2-layout.png" alt="Evic Browser layout" width="800">
</p>

<p align="center">
  <img src="images/3-themes.png" alt="Evic Browser themes" width="800">
</p>

<p align="center">
  <img src="images/4-import.png" alt="Evic Browser import" width="800">
</p>

<p align="center">
  <img src="images/5-engine.png" alt="Evic Browser engine" width="800">
</p>

<p align="center">
  <img src="images/6-finishdefault.png" alt="Evic Browser finish default setup" width="800">
</p>

<p align="center">
  <img src="images/7-newtab.png" alt="Evic Browser new tab" width="800">
</p>

## What it can do

- **Two layouts:** Evic's own, with the bar at the bottom, or the Classic Layout with tabs at the top
- **Tabs:** group them, search them, or drag them into another window
- **Side panel:** bookmarks, history, a reading list and Google Lens, next to the page
- **Site panel:** see and change what a website may do, from the icon in the address bar. Each website also has its own settings page
- **Extensions:** choose which ones show in the bar. Their options open over the page
- **Passwords:** a key in the address bar shows the ones you saved for that website
- **Bookmarks:** in folders, with icons that stay saved on your computer
- **Streaming:** Netflix and similar sites open in a normal tab, with Microsoft WebView2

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

## Help

Open the menu, then Help. Under Troubleshooting are fixes for a page that looks wrong or a video that does not play. Contact writes to us.

## Good to know

- [Privacy policy](PRIVACY.md)
- [Changed engine files](engine)
- Questions and problems: notazurerl@evicmail.com

Evic Browser is not open source. This page holds its releases, and the open-source files that it changed. © 2026 Evic. All rights reserved.
It contains open-source parts, which keep their own licences. See [Licences.txt](Licences.txt), which is also in Evic's program folder, and [all licences](engine/licences.html).
