# Development guide

casa-lol is a React + Vite app packaged for Android with Capacitor. It controls
the house device at `http://192.168.1.33`, so your computer or phone must be on
the same network as the device.

## npm commands

Run `npm install` once before using them.

| Command           | What it does                                                             |
| ----------------- | ------------------------------------------------------------------------ |
| `npm run dev`     | Starts the dev server. Requests use `CapacitorHttp`.                     |
| `npm run dev:web` | Starts the dev server. Requests use `fetch` through the `/device` proxy. |
| `npm run build`   | Checks types and builds the app into `dist/`.                            |
| `npm run lint`    | Runs ESLint.                                                             |
| `npm run preview` | Serves the contents of `dist/` locally.                                  |

### `dev` or `dev:web`?

Use `npm run dev:web` to work in the browser. It sends requests through the
proxy in `vite.config.ts`, which avoids CORS errors.

The proxy doesn't exist inside the Android app, so always use the normal
`npm run build` for Android, never `--mode web`. The switch between the two is
in `src/api/http.ts`.

## Build for Android

### Requirements

- Android SDK 36
- JDK 21 or newer (the one bundled with Android Studio works)
- These variables in `~/.bashrc`, adjusted to your own paths:

  ```bash
  export ANDROID_HOME="$HOME/Android/Sdk"
  export JAVA_HOME="/opt/android-studio/jbr"
  ```

### Build and run

1. Enable **USB debugging** on the phone, connect it and accept the prompt. You
   can also use an emulator.
2. From the project root, run:

   ```bash
   npm run build
   npx cap run android
   ```

3. Choose a device from the list.

`npx cap run android` copies `dist/` into the Android project, compiles the APK,
installs it and opens the app. It does **not** build the web code, so run
`npm run build` first every time you change something in `src/`.

To skip the device list, pass the target ID:

```bash
npx cap run android --list
npx cap run android --target <target-id>
```

The debug APK is saved in `android/app/build/outputs/apk/debug/app-debug.apk`.

## Troubleshooting

| Problem                                             | Solution                                                                              |
| --------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `ERR_SDK_NOT_FOUND: No valid Android SDK root found` | Set `ANDROID_HOME`, then open a new terminal.                                         |
| `invalid source release: 21`                        | Java is too old. Point `JAVA_HOME` to JDK 21 or newer.                                |
| The phone isn't listed                              | Check it with `adb devices`, unlock it and accept the USB debugging prompt.           |
| The app shows an old version                        | Run `npm run build` before `npx cap run android`.                                     |
| The app can't reach the device                      | Connect the phone to the same network as `192.168.1.33`.                              |
