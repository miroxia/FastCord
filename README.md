# FastCord

FastCord is an independent Windows desktop-app starter built with Rust, Tauri 2, React, TypeScript and Vite.

## Current status

This is **0.1.0 Preview**. It includes a working desktop UI shell with:
- navigation and chat-interface preview;
- theme presets and an editable CSS preview;
- a demo plugin manager (toggle state is currently in memory);
- a placeholder modifications store;
- appearance/settings screens.

It does **not** yet connect to Discord, sync real messages, install third-party plugins, or distribute themes. Those require separate implementation and testing.

## Important Discord integration note

FastCord must use supported Discord APIs and OAuth2 flows. Do not automate normal user accounts, use self-bot behavior, extract client tokens, or modify Discord's official client. Discord API access is subject to Discord's developer terms and supported capabilities. The current UI is an independent shell, not a replacement Discord client connected to user accounts.

## Windows prerequisites

1. Windows 10/11 64-bit.
2. Node.js LTS (npm included).
3. Rust stable via https://rustup.rs/
4. Microsoft C++ Build Tools / Visual Studio Build Tools with **Desktop development with C++**.
5. WebView2 Runtime (normally present on current Windows 10/11 installations).

Tauri's Windows prerequisites: https://tauri.app/start/prerequisites/

## Build automatically on GitHub

The included GitHub Actions workflow `.github/workflows/build-windows.yml` builds the Windows NSIS installer on GitHub-hosted Windows runners whenever code is pushed to `main`/`master`, a `v*` tag is pushed, or the workflow is started manually.

After a successful run:
1. Open the repository's **Actions** tab.
2. Open the latest **Build FastCord for Windows** run.
3. Download the **FastCord-Windows-Installer** artifact.

This means you do not need Rust or Visual Studio Build Tools installed locally just to get a CI build.

## Build locally and create the installer

Open PowerShell in this folder:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\build-windows.ps1
```

Or run manually:

```powershell
npm install
npm run tauri -- build
```

The NSIS installer should be generated under:

```text
src-tauri\target\release\bundle\nsis\
```

The installer is built on your Windows machine. This source archive does not contain a precompiled Windows `.exe`.

## Run in development mode

```powershell
npm install
npm run tauri -- dev
```

## Project layout

```text
FastCord/
├── src/                    # React UI
├── src-tauri/              # Rust + Tauri desktop shell
├── build-windows.ps1       # Windows installer build script
├── package.json
└── README.md
```
