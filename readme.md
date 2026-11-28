# @dvantage/vue-facing-decorator

[![npm](https://img.shields.io/npm/v/@dvantage/vue-facing-decorator?style=flat-square)](https://www.npmjs.com/package/@dvantage/vue-facing-decorator)
[![License](https://img.shields.io/npm/l/@dvantage/vue-facing-decorator?style=flat-square)](LICENSE)

Class components for Vue 3 with TypeScript decorators.

`@dvantage/vue-facing-decorator` is a fork of [vue-facing-decorator](https://github.com/facing-dev/vue-facing-decorator) 4.0.1.

## Differences from vue-facing-decorator

- The `facing-metadata` dependency is inlined into the sources, so the package has no dependencies of its own.
- The package is built with TypeScript 6 and tested against Vue 3.5.
- Optional props declared through `TSX<Props>()` stay optional in the component types, also when the component is passed through `mixins()`.
- A class exported without `toNative()` gets hot module replacement in the Vite dev server: the `__hmrId` that `@vitejs/plugin-vue` sets on the class is moved to the component options.

## Installation

```sh
npm install @dvantage/vue-facing-decorator
```

For stage 2 decorators, enable `experimentalDecorators` in `tsconfig.json`:

```json
{
    "compilerOptions": {
        "experimentalDecorators": true
    }
}
```

Stage 3 decorators are supported as well; the [documentation](https://facing-dev.github.io/vue-facing-decorator/#/en/stage3-decorators/stage3-decorators) covers their setup.

## Usage

```vue
<template>
    <button @click="increment">{{ count }}</button>
</template>

<script lang="ts">
import { Component, Vue, toNative } from '@dvantage/vue-facing-decorator'

@Component
class Counter extends Vue {
    count = 0

    increment() {
        this.count++
    }
}

export default toNative(Counter)
</script>
```

The class goes into a regular `<script>` block, not `<script setup>`, and `toNative` converts it into a component that Vue can use.

## Documentation

The API is the same as in vue-facing-decorator 4.0.1, so [its documentation](https://facing-dev.github.io/vue-facing-decorator/) applies. Only the package name in imports is different.

## Development

```sh
npm ci
npm run build
npm run lint
npm test
```

The tests run twice, with stage 2 and with stage 3 decorators. CI runs the same commands on Node.js 26.

## License

MIT, see [LICENSE](LICENSE). The original library is written by [facing-dev](https://github.com/facing-dev).
