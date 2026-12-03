# AGENTS.md

Instructions for AI agents and LLMs working on this repository.

## What this project is

**Pony Driland** is a fan-fiction reader. It is a static, client-side single page
application: the whole story is a set of JSON chapter files, and the reader
turns them into a scrolling page with soundtrack, weather, day/night cycle and
an optional AI chat room.

There is no backend in this repository. Everything under `src/` runs in the
browser. The only server code is the build pipeline in `build/`.

## Read this first: `tiny-essentials` is the core of the codebase

> **`tiny-essentials` is not a normal dependency. It is the foundation the whole
> project is built on.**

`tiny-essentials` is a zero-dependency utility library by the same author
([JasminDreasond](https://github.com/JasminDreasond)). This project consumes it
through **36 distinct entrypoints** across **59 of the 90 source files**. Before
writing a helper, check whether `tiny-essentials` already ships it.

### The rule

**Never reimplement something that `tiny-essentials` already provides.**

When you need a utility, the order of preference is:

1. **`tiny-essentials`** — check `node_modules/tiny-essentials/dist/llms.txt`
   for the full index of 202 entrypoints.
2. **An existing project module** — see the module map below.
3. **New code** — only when neither of the above has it.

### How to check what is available

```bash
# Full index of every entrypoint, with a one-line summary each
cat node_modules/tiny-essentials/dist/llms.txt

# Every documentation file in one file
cat node_modules/tiny-essentials/dist/llms-full.txt

# Machine readable index (entrypoints, symbols, types)
cat node_modules/tiny-essentials/dist/api.json
```

### Import rules

Import the **deepest subpath** that solves the problem. The root entrypoint
re-exports everything and defeats tree-shaking.

```js
// ❌ pulls the whole library into the bundle
import { countObj } from 'tiny-essentials';

// ✅ only the module you need
import { countObj } from 'tiny-essentials/basics/objChecker';
```

### The entrypoints this project actually uses

| Entrypoint                                         | Used for                                       |
| -------------------------------------------------- | ---------------------------------------------- |
| `libs/html/TinyHtml`                               | DOM wrapper. The backbone of every UI file.    |
| `libs/html/TinyHtmlElems`                          | Typed element builders (`Icon`, `Input`, ...). |
| `libs/html/TinyDomReadyManager`                    | Deferred bootstrap.                            |
| `libs/html/templates/TinyLoadingScreen`            | The loading overlay.                           |
| `libs/html/notification/TinyNotifications`         | Desktop notifications.                         |
| `libs/html/notification/TinyToastNotify`           | Toast messages.                                |
| `libs/html/scroll/TinyAfterScrollWatcher`          | Scroll position tracking.                      |
| `libs/storage/TinyLocalStorage`                    | Namespaced `localStorage` (`tinyLs`).          |
| `libs/router/TinyRouter`                           | Client-side routing.                           |
| `libs/media/TinyMediaPlayer`                       | Soundtrack player (adapter based).             |
| `libs/math/TinySimpleDice`                         | Dice notation parser.                          |
| `libs/math/TinyAdvancedRaffle`                     | Weighted playlist shuffle.                     |
| `libs/array/TinyArrayPaginator`                    | Chapter list pagination.                       |
| `libs/color/TinyColorConverter`                    | Hex → RGB for the sky shader.                  |
| `libs/text/TinyTextRangeEditor`                    | Text selection in the AI composer.             |
| `libs/tools/TinyDebugger`                          | Logging (`[app]` prefix in the console).       |
| `libs/utils/TinyPromiseQueue`                      | Serialized player commands.                    |
| `libs/utils/TinyUserActivationDetector`            | Audio autoplay unlock.                         |
| `libs/sw/*`                                        | Service worker engine and cache plugins.       |
| `webTemplates/bootstrap/5.3/html/BootstrapDialogs` | `alert`/`confirm`/`prompt` modals.             |
| `webTemplates/socket.io/4.8/stream/Client`         | Chat room transport.                           |
| `basics/objChecker`                                | `isJsonObject`, `isValidObj`, `countObj`.      |
| `basics/simpleMath`                                | `getAge`, `formatBytes`, percentages.          |
| `basics/clock`                                     | `formatTimer`, `breakdownDuration`.            |
| `basics/text`                                      | `toTitleCase`, `safeTextTrim`.                 |
| `basics/html`                                      | `readJsonBlob`, `readBase64Blob`, `fetchJson`. |
| `basics/media/youtube`                             | `fetchYouTubeOEmbed`.                          |

### Worked example

This is the kind of change that keeps coming up. Before:

```js
// ❌ hand-rolled, and subtly wrong (no short hex, no validation)
const hex = (hex) => {
  const int = parseInt(hex.replace('#', ''), 16);
  return [((int >> 16) & 255) / 255, ((int >> 8) & 255) / 255, (int & 255) / 255];
};
```

After:

```js
// ✅ the library already does this, including the #abc form
import TinyColorConverter from 'tiny-essentials/libs/color/TinyColorConverter';

const hex = (value) => TinyColorConverter.hexToRgb(value).map((c) => c / 255);
```

## Project layout

```
src/
├── start.mjs              Entry point. Boots the reader, loads the chapters.
├── important.mjs          Shared singletons: storage, loader, notifications, Firebase.
├── dev.mjs                `isDev` flag and the console wrapper.
│
├── chapters/              Story data (soundtrack, characters, config).
├── chapter_manager/       The reader itself.
│   ├── index.mjs          Chapter list, search, pagination.
│   ├── updater.mjs        Applies a story line to the DOM (weather, music, ...).
│   ├── music/             Soundtrack: player, playlists, metadata, raffle.
│   └── weather/           WebGL sky: shaders, palettes, moon phases.
│
├── ai/                    Chat room and AI assistant.
│   ├── aiSoftware.mjs     The AI sidebar (largest file in the project).
│   ├── socketClient.mjs   Room protocol.
│   ├── buttons/           One file per sidebar action.
│   └── software/          AI providers, storage, RPG data.
│
├── files/                 Chapter loading and the shared `tinyLib` helpers.
├── fixStuff/              Markdown post-processing (URLs, images, spoilers).
├── markdown/              Markdown extensions (fences, spoilers, NSFW).
├── modules/               Bootstrap wrappers and the paginator.
├── router/                URL <-> page mapping.
├── html/                  Cached singletons for the static DOM nodes.
├── pwa/                   Service worker and install prompt.
└── scss/                  Styles.
```

### Where to make a change

| I want to...                        | Go to                             |
| ----------------------------------- | --------------------------------- |
| Change how a story line is rendered | `src/chapter_manager/updater.mjs` |
| Change the chapter list or search   | `src/chapter_manager/index.mjs`   |
| Change the soundtrack behaviour     | `src/chapter_manager/music/`      |
| Change the sky or the weather       | `src/chapter_manager/weather/`    |
| Add a sidebar button                | `src/ai/buttons/`                 |
| Change the AI prompt or provider    | `src/ai/software/`                |
| Add a route                         | `src/router/pages.mjs`            |
| Add a Markdown feature              | `src/markdown/`                   |
| Change a shared helper              | `src/files/tinyLib.mjs`           |

## Conventions

- **ESM only.** Every file is `.mjs` and uses `import`/`export`.
- **JSDoc, not TypeScript.** Types live in `@param`/`@returns`/`@typedef` and
  are checked by `tsc` through `tsconfig.json`. Do not add `.ts` files.
- **`TinyHtml`, not `document.querySelector`.** The wrappers in `src/html/`
  cache the singletons; use them.
- **Comments explain _why_.** The codebase is heavily commented on purpose.
  Do not add a comment that restates the line below it.
- **Prettier** owns the formatting: `npm run prettier`.

## Commands

```bash
npm run dev            # dev server with the debug build
npm run build          # production build into dist/WEBSITE
npm run build:files    # rebuild the bundle only
npm run prettier       # format src/, build/ and temp/
npm run update-chapter # regenerate the chapter data
npm run update-version # propagate version.json to the HTML files
```

Node **>= 24** is required.

## Things that will bite you

- **`public/` is copied, not bundled.** A file that is not imported is still
  shipped. A file that is imported is bundled _and_ copied unless it lives in
  `src/`.
- **The build drops large `.wav` files** when a lighter version exists. See
  `build/README.md` before debugging a missing audio file.
- **The reader is scroll driven.** `updater.mjs` runs on every scroll event and
  diffs against the previous state. Do not add work that assumes it runs once.
- **Audio needs a user gesture.** Anything that plays sound must go through
  `audioUnlock` in `src/important.mjs`.
- **`tiny-essentials` is pinned to a minor range.** Its API moves fast; check
  the installed version in `node_modules/tiny-essentials/package.json` before
  relying on a signature.
