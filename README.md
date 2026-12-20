# lesleyhou.com

![flipping through the site](./docs/pages.gif)

## running it

node 26 (pinned in `.nvmrc`):

```sh
nvm use
npm ci
npm run dev
```

- `npm run build` typechecks and builds into `dist`, `npm run preview` serves it
- `npm run lint` and `npm run format` keep things tidy (`format:check` to only check)

## theme

colors and fonts are css variables in `src/styles/base.css`.

| color | hex |
| --- | --- |
| paper | ![#F1EFE9](https://dummyimage.com/10x10/F1EFE9/F1EFE9) `#F1EFE9` |
| ink | ![#141414](https://dummyimage.com/10x10/141414/141414) `#141414` |
| pink | ![#FF9CC0](https://dummyimage.com/10x10/FF9CC0/FF9CC0) `#FF9CC0` |
| ballpoint | ![#2340A8](https://dummyimage.com/10x10/2340A8/2340A8) `#2340A8` |
| stamp red | ![#D0281E](https://dummyimage.com/10x10/D0281E/D0281E) `#D0281E` |

fonts are [fraunces](https://fonts.google.com/specimen/Fraunces), [courier prime](https://fonts.google.com/specimen/Courier+Prime) and [space mono](https://fonts.google.com/specimen/Space+Mono). hosted on aws amplify.
