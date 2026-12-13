# SanAndreasModKit

**Skip the setup. Start modding.**

A ready-to-use C++ development environment for creating **32-bit ASI plugins** for **Grand Theft Auto: San Andreas (v1.0 US)**.

Built with C++23, CMake, MSVC, and [DK22Pac's plugin-sdk](https://github.com/DK22Pac/plugin-sdk), this project eliminates much of the initial development setup so you can focus on writing mods instead of spending hours configuring your toolchain.

---

## Why SanAndreasModKit?

Getting started with GTA San Andreas modding isn't particularly straightforward. Setting up the correct compiler architecture, integrating plugin-sdk, configuring CMake, handling compiler flags, and getting clangd to recognize everything can take considerable time before writing your first line of mod code.

**SanAndreasModKit aims to solve that problem.**

It provides a preconfigured development environment with:

- **32-bit x86 targeting** :- Correct architecture for GTA San Andreas v1.0 US.
- **C++23 support** :- Modern C++ development using MSVC.
- **plugin-sdk integration** :- Preconfigured SDK integration through CMake.
- **Automated builds** :- Simple npm commands for configuring, building, and rebuilding.
- **clangd integration** :- Automated compilation database generation and `.clangd` synchronization.
- **Reusable project structure** :- A clean starting point for your own ASI plugins.

The goal is simple: clone the repository, configure your SDK path, and start developing.

---

## Tech Stack

| Component | Technology |
|:--|:--|
| Language | C++23 |
| Game | Grand Theft Auto: San Andreas (v1.0 US) |
| SDK | DK22Pac's plugin-sdk |
| Compiler | MSVC (x86 / Win32) |
| Build System | CMake + Ninja |
| Task Runner | Node.js / npm |
| Language Server | clangd (optional) |
| Output | `.asi` plugin |

---

## Prerequisites

Before getting started, make sure the following tools are installed:

| Requirement | Details |
|:--|:--|
| Operating System | Windows (x64 host) |
| IDE / Compiler | Visual Studio 2026 Community |
| C++ Workload | Desktop development with C++ |
| Target Architecture | 32-bit (Win32 / x86) |
| Windows SDK | Windows 10/11 SDK |
| Build System | CMake 3.20+ |
| Build Generator | Ninja (bundled with Visual Studio) |
| Task Runner | Node.js (npm) |
| Game SDK | DK22Pac's plugin-sdk |
| LSP (Optional) | clangd |

> **Important:** The development environment runs on 64-bit Windows, but the plugin must be compiled for **32-bit x86** to work with GTA San Andreas v1.0 US.

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/XtremeRahul007/san-andreas-mod-kit.git
cd san-andreas-mod-kit
```

### 2. Configure the SDK path

Open `CMakeLists.txt` and locate:

```cmake
set(SDK_DIR "Path/To/The/plugin-sdk")
```

Replace the placeholder with your local plugin-sdk directory.

For example:

```cmake
set(SDK_DIR "C:/Development/plugin-sdk")
```

Make sure the directory contains the expected plugin-sdk headers and libraries.

### 3. Configure the project

```bash
npm run configure
```

This configures the Win32 Release build in `build/`.

### 4. Build your plugin

```bash
npm run build
```

After a successful build, your ASI plugin will be available at:

```text
build/
└── Release/
    └── MySanAndreasMod.asi
```

**That's it! Your development environment is ready.**

---

## Build & Development Commands

All common development tasks are automated through `package.json`.

| Command | Description |
|:--|:--|
| `npm run configure` | Configures the Win32 Release build in `build/` |
| `npm run build` | Builds the Release `.asi` binary |
| `npm run rebuild` | Performs a clean Release build from scratch |
| `npm run clangd` | Generates the compilation database and synchronizes clangd configuration |
| `npm run clean` | Removes `build/` and `build-clangd/` artifacts |

### Build Output

```text
build/
└── Release/
    └── MySanAndreasMod.asi
```

The generated `.asi` file is your compiled game plugin.

---

## Project Structure

```text
SanAndreasModKit/
│
├── src/
│   └── main.cpp
│       └── Mod entry point and game event hooks
│
├── scripts/
│   └── sync-clangd.mjs
│       └── Generates .clangd configuration
│
├── CMakeLists.txt
│   └── CMake build configuration
│
├── package.json
│   └── Build and development task scripts
│
├── .gitignore
│
└── README.md
```

---

## Editor & clangd Configuration

This project optionally supports **clangd** for C++ code intelligence, diagnostics, and navigation.

Because plugin-sdk targets 32-bit Windows, clangd needs to understand the project's architecture, compiler flags, include directories, and preprocessor definitions.

### Target Configuration

| Setting | Value |
|:--|:--|
| Target Triple | `i686-pc-windows-msvc` |
| Game Macro | `GTASA` |
| Game Version Macro | `PLUGIN_SGV_10US` |
| Rendering Macro | `RW` |
| Runtime Library | `/MT` |

### Synchronize clangd

Run:

```bash
npm run clangd
```

This automatically:

1. Generates `compile_commands.json` using the Ninja build system.
2. Stores the compilation database in `build-clangd/`.
3. Executes `scripts/sync-clangd.mjs`.
4. Generates or updates the root `.clangd` configuration.
5. Normalizes the required include directories (`-I`) and preprocessor definitions (`-D`).

> **Tip:** Whenever you add new include directories or preprocessor definitions to `CMakeLists.txt`, rerun `npm run clangd` and restart your editor's clangd language server.

---

## Installation & Testing

To test your compiled plugin inside GTA San Andreas, you need an ASI loader.

### 1. Install an ASI Loader

You can use either:

- [Ultimate ASI Loader](https://github.com/ThirteenAG/Ultimate-ASI-Loader)
- [Silent's ASI Loader](https://www.mixmods.com.br/)

Follow the respective installation instructions.

### 2. Copy Your Plugin

Copy the compiled `.asi` file:

```text
build/Release/MySanAndreasMod.asi
```

Into your GTA San Andreas installation directory, or its `scripts/` directory if supported by your ASI loader configuration.

### 3. Launch the Game

Start:

```text
gta_sa.exe
```

Make sure you're running **Grand Theft Auto: San Andreas v1.0 US**.

---

## Development Notes

- **Not an SDK replacement:** This project uses DK22Pac's plugin-sdk as its underlying game-modification framework.
- **Architecture:** Specifically configured for 32-bit x86.
- **Game Compatibility:** Targets GTA San Andreas v1.0 US.
- **Runtime:** Uses the static MSVC runtime (`/MT`).
- **SDK Dependency:** Requires a locally installed plugin-sdk.
- **Build Automation:** Common development operations are managed through npm scripts.
- **Editor Support:** clangd configuration is generated from the CMake compilation database.

---

## Who Is This For?

SanAndreasModKit is intended for:

- Developers who want to start creating GTA SA ASI plugins.
- C++ developers exploring game modification.
- Beginners struggling with the initial plugin-sdk and MSVC setup.
- Existing modders who want a reusable CMake-based development environment.

---

## A Note About This Project

This project exists because getting started with GTA San Andreas modding took far more time than actually writing the first line of code.

There wasn't a straightforward, well-documented setup path available for the exact development environment I wanted.

So I decided to build one.

Hopefully, this saves someone else the hours of setup and troubleshooting I had to go through.

**Happy modding!**

---

## License

MIT
