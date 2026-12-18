# Get global

🌍 Returns the global object regardless of the environment.

## Demo

The demo is published on GitHub Pages at [nevoland.github.io/get-global](https://nevoland.github.io/get-global/).

## Usage

The main function is default exported from the main entry-point through an ES6 module:

```js
import { getGlobal } from "@nevoland/get-global";

const { setTimeout } = getGlobal();
```

## Installation

Install with the [Node Package Manager](https://www.npmjs.com/package/@nevoland/get-global):

```bash
npm install @nevoland/get-global
```

## Documentation

Documentation is generated [here](doc/README.md).

## Contributing

[CONTRIBUTING.md](CONTRIBUTING.md) describes how to set up, test and release this project, and the conventions its code follows.
