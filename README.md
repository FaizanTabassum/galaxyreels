[![GalaxyReels Link on a rotating-bezel Galaxy Watch](docs/assets/cover.png)](https://faizantabassum.github.io/galaxyreels/)

# GalaxyReels Link

Turn the bezel on a Galaxy Watch to scroll through Instagram Reels on your Android phone. Tap the count to see how many Reels you’ve scrolled through in this session. Set a reminder on the phone to feel a double pulse when you reach your limit.

**[Try the interactive demo](https://faizantabassum.github.io/galaxyreels/#demo)** · **[Setup guide](https://faizantabassum.github.io/galaxyreels/#setup)** · **[Report a bug](https://github.com/FaizanTabassum/galaxyreels/issues)**

## Link 1.2 beta 1

Install both APKs. You need a paired phone and watch with Google Play services.

| Device | Signed download | Requirements |
| --- | --- | --- |
| Phone | [GalaxyReels-phone.apk](https://github.com/FaizanTabassum/galaxyreels/releases/download/v1.2.0-beta1/GalaxyReels-phone.apk) | Android 9 or newer with Instagram |
| Watch | [GalaxyReels-watch.apk](https://github.com/FaizanTabassum/galaxyreels/releases/download/v1.2.0-beta1/GalaxyReels-watch.apk) | Wear OS 3 or newer |

[Release notes](https://github.com/FaizanTabassum/galaxyreels/releases/tag/v1.2.0-beta1) · [SHA-256 checksums](https://github.com/FaizanTabassum/galaxyreels/releases/download/v1.2.0-beta1/SHA256SUMS.txt)

The demo illustrates the Galaxy Watch8 Classic. The earlier Link build was tested on a Watch6 Classic for scrolling, pause and media volume. This beta adds the new dial, activity history and haptic reminders. Feedback from other models is welcome.

1. Install the phone APK on your phone. Use the [wireless ADB guide](https://faizantabassum.github.io/galaxyreels/#setup) to install the watch APK from a computer. Turn debugging off afterwards. The phone app can download the watch APK, but this beta still needs the computer for watch installation and updates.
2. Stop the older Direct app if you see a pointer or phone picker. Open **GalaxyReels Link** on both devices.
3. Choose **Remote → Test watch controls** on your phone. Turn the bezel and check that a command arrives. Press **End test** to exit. Test mode leaves playback, volume and activity totals unchanged.
4. Review the disclosure and enable **Allow watch control**. In Accessibility, choose **Installed apps → GalaxyReels remote**. If Android blocks an install or permission, keep protection enabled and stop.
5. Open a full-screen Reel on your unlocked phone in portrait. Close comments and menus before using the remote.

## Wrist controls

| On the watch | Effect |
| --- | --- |
| Turn clockwise or counterclockwise | Next or previous Reel |
| Tap the arrows | Scroll without a bezel |
| Tap the center | Send a single tap to pause or resume |
| Hold the heart | Send a double tap to like |
| Tap the speaker | Turn for phone volume, tap the center to toggle mute and tap the check to return |
| Tap the count | Switch between today and this session |
| Hold the count | Reverse bezel direction |
| Tap the clock | Keep the screen awake for five minutes |

## Activity and privacy

The lime ring tracks completed forward swipes from Link. It can’t verify which video loaded. Manual swipes, repeats without a swipe and backward gestures do not add to the counter. The blue ring estimates remote time using short intervals between confirmed checks while Instagram is in front. A session expires after 90 seconds without input.

In **Limits**, adjust daily reminders, the interval between break prompts and watch haptics. The phone keeps daily totals for seven days. You can clear that history in Limits.

Accessibility lets Link inspect the active app and window bounds, dispatch gestures and control media volume. It can’t distinguish a Reel from another Instagram screen. Only use the remote on full-screen Reels. The app does not collect account information, screenshots, messages or captions. Commands, current daily totals and preferences use the [Wear OS Data Layer](https://developer.android.com/training/wearables/data/overview), which can use Google’s cloud when Bluetooth is unavailable. You can turn off the remote or revoke access at any time.

Independent project. Unaffiliated with Samsung, Meta or Instagram.
