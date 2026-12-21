<p align="center">
  <img src="screenshots/ember.png" width="98" alt="Ember's aurora flame">
</p>

<h1 align="center">Ember</h1>
<p align="center">An offline Android streak tracker for studying and working out.</p>
<p align="center">
  <a href="https://github.com/ItsPrashantPunia/Ember/releases/latest/download/Ember.apk"><strong>Download the APK</strong></a> ·
  <a href="https://github.com/ItsPrashantPunia/Ember/releases/latest">Release notes</a> ·
  <a href="#build-from-source">Build from source</a>
</p>

Ember gives **Study** and **Workout** one rest day each week. Miss a study session on Tuesday and your streak stays intact. Check in on Wednesday and the count goes up by one. Miss Thursday too and the study streak ends at midnight. Your workout streak is independent.

<p align="center">
  <img src="screenshots/study.jpg" width="24%" alt="Study dashboard with an 11-day streak">
  <img src="screenshots/workout.jpg" width="24%" alt="Workout with one protected day and a midnight reminder">
  <img src="screenshots/history.jpg" width="24%" alt="Monthly calendar with completed days and rest days">
  <img src="screenshots/milestones.jpg" width="24%" alt="Five flame milestones through day 365">
</p>

<p align="center"><sub>Mobile previews with sample check-ins. A fresh install starts at zero.</sub></p>

## How it works

- **Check in once a day.** Tap **Mark as done** after a session. Undo is available until local midnight.
- **Take a rest day.** The first missed day in a Monday–Sunday week protects a running streak without increasing the count. Unused rest days expire at the end of the week.
- **Watch the flame grow.** It turns blue at 10 check-ins, mint at 20, pink at 50, gold at 100 and multicolor at 365. Tap the next goal to see the full set.
- **Look back.** History distinguishes check-ins, rest days and streak breaks. Your best streak and all-time total survive a break.

## Install on Android

1. On a phone running Android 8.0 or newer, download [Ember.apk](https://github.com/ItsPrashantPunia/Ember/releases/latest/download/Ember.apk) and open it in Files.
2. Follow Android’s installation prompts. Open Ember and allow notifications if you want reminders.
3. Tap the bell to change the reminder time. The defaults are 6 PM for Study and 7 PM for Workout. **Settings → Send test notification** checks whether alerts can appear.
4. In **Settings → Home screen widget**, tap **Add to home screen**. If the launcher uses its own picker, long-press an empty area on your home screen and choose **Widgets → Ember**.

The optional 9 PM warning applies when a streak is at risk. Checking in stops further reminders for that habit that day. Battery restrictions can delay alerts. Android controls pop-ups and lock-screen visibility.

## Privacy

Ember stores check-ins and preferences on the phone. It has no account system, analytics, ads or internet permission. There is no cloud backup. Uninstalling or clearing app storage erases your history.

## Build from source

Install Node.js 22 or newer, JDK 17, Android SDK Platform 35 and Build Tools 35.0.0. Set `JAVA_HOME` and `ANDROID_HOME` to their installation folders. Run the following from the project root.

```sh
node tests/run.cjs
node build-android.mjs
```

The build compiles the Java classes, embeds the offline interface and font, aligns the package and verifies its signature. The result is `build/Ember.apk`. A first build generates a local signing key in `private/`. Keep that folder private and backed up if you distribute your own builds. Use `EMBER_KEYS` to choose a different signing directory. Android requires the same signing key for in-place updates.

For the interactive PC demo, run `node build-web.mjs` and open `build/preview.html`. The preview uses sample data and simulated reminders. It never changes the phone’s records.

## Development

The [Java code](app/src/main/java/app/ember/streaks) handles device storage, Android notifications and the widget. The [interface](web) runs locally in a WebView. The [tests](tests) compare the Java and JavaScript rules across 28,685 cases and check reminder scheduling around midnight and daylight saving changes.

Pre-rendered icons are included. To regenerate them after changing the SVG artwork, install `sharp` locally and run `node render-icons.cjs`.

## Contributing

[Report a bug or suggest a change](https://github.com/ItsPrashantPunia/Ember/issues). For notification or widget issues, include your phone model, Android version, launcher and what happened. Please remove personal details from screenshots.

## License

Ember is available under the [MIT License](LICENSE). The bundled Manrope typeface uses the [SIL Open Font License](web/Manrope-OFL.txt).
