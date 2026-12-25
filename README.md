[![GalaxyReels — Turn the bezel. Scroll Reels. A free Galaxy Watch remote for Instagram.](docs/assets/cover.png)](https://faizantabassum.github.io/galaxyreels/)

<div align="center">

**[Try the interactive demo](https://faizantabassum.github.io/galaxyreels/#demo)** &nbsp; · &nbsp; **[Install both apps](https://faizantabassum.github.io/galaxyreels/#setup)** &nbsp; · &nbsp; **[Report an issue](https://github.com/FaizanTabassum/galaxyreels/issues)**

</div>

# GalaxyReels

Leave your phone on its stand. Turn the bezel on your Galaxy Watch to move through Instagram Reels, tap to pause, or hold the heart to like a Reel. The video stays on your phone.

**Free public beta** for Android and Wear OS. No extra login, ads or subscription. This repository hosts the product page and signed downloads. Physical watch and Instagram testing is pending.

## Get the beta

| Device | Download | Requirements |
| --- | --- | --- |
| Phone | [GalaxyReels-phone.apk](https://github.com/FaizanTabassum/galaxyreels/releases/download/v1.0.0-beta1/GalaxyReels-phone.apk) | Android 9 or later with Instagram |
| Watch | [GalaxyReels-watch.apk](https://github.com/FaizanTabassum/galaxyreels/releases/download/v1.0.0-beta1/GalaxyReels-watch.apk) | Paired Wear OS 3 or later |

Use the two APKs together. Both devices need Google Play services. Older Tizen watches and iPhones aren’t supported. [Verify the SHA-256 checksums](https://github.com/FaizanTabassum/galaxyreels/releases/download/v1.0.0-beta1/SHA256SUMS.txt) or [read the release notes](https://github.com/FaizanTabassum/galaxyreels/releases/tag/v1.0.0-beta1).

1. Install the phone APK on Android. Install the watch APK from your computer using [the wireless ADB guide](https://faizantabassum.github.io/galaxyreels/#setup).
2. Open GalaxyReels on your phone. Review the disclosure, turn on **Allow watch control** and enable **GalaxyReels remote** in Accessibility.
3. Open a Reel full-screen on your unlocked phone in portrait. Close comments and menus, then open the watch remote.

## Wrist controls

| On the watch | On the phone |
| --- | --- |
| Turn clockwise / counterclockwise | Next / previous Reel |
| Tap the down / up arrow | Next / previous without the bezel |
| Tap the green center | Single tap to pause or resume |
| Hold the pink heart | Double tap to like |
| Tap the blue speaker | Turn for media volume, tap the center to mute or unmute, or tap the check to return |
| Hold the Reels title | Reverse bezel direction |
| Tap the clock | Keep the watch screen awake for up to five minutes |

## Privacy and permissions

Android Accessibility grants powerful window and gesture permissions. GalaxyReels checks the active app and window bounds before dispatching a gesture. **It cannot tell a Reel from a feed, chat or menu inside Instagram.** Only use the controls while viewing a Reel. Instagram's tap behavior can vary. A watch confirmation means Android completed the gesture. Media volume changes apply across apps.

GalaxyReels does not collect credentials, captions, messages or screenshots. Control commands and responses use the [Wear OS Data Layer](https://developer.android.com/training/wearables/data/overview), which can route through Google’s cloud without Bluetooth. Turn off watch control in the phone app or revoke the Accessibility service at any time.

[Frequently asked questions](https://faizantabassum.github.io/galaxyreels/#faq) · [Android restricted settings guidance](https://support.google.com/android/answer/12623953)

Independent project. Unaffiliated with Samsung, Meta or Instagram.
