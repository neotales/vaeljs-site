---
title: Publishing JSR Packages for VaelJS
description: How multi-runtime JSR packages look up optional vael:* and node:* built-in modules at runtime using Vael.getBuiltInModule() without failing deno publish.
---

`deno publish` rejects static imports such as `import { platform } from "vael:os"` with `invalid-external-import`. For packages such as `@neotales/*` that publish to [JSR](https://jsr.io) and support multiple runtimes, look up optional VaelJS modules at runtime with `Vael.getBuiltInModule("vael:...")`.

Guard both `Vael` and the method so the package still loads outside VaelJS, and do not place a static `vael:` import anywhere in the published dependency graph.

## Optional `vael:*` and `node:*` Lookups

Since `v0.0.0-alpha.16`, `globalThis.Vael?.getBuiltInModule?.("node:...")` works in both native engines (`vjs` and `vjs-lite`) when Node compatibility is enabled, even without `--node-globals`:

- A missing, disabled, or unknown module returns `undefined`.
- `--no-node-compat` disables all `node:*` lookups (while keeping `vael:*` modules available).
- If `node:*` compatibility is **required** rather than optional, use a standard `node:*` import instead.
- On hosts with a `process` global (or under `--node-globals`), `process.getBuiltinModule` provides a standard fallback lookup.

## Copy-Paste TypeScript Example

This example reports the host platform when available and returns `undefined` instead of guessing on an unsupported runtime. It normalizes `"win32"` from `node:os` to `"windows"` so callers see the same platform identifier across engines. The small structural types keep the package independent of VaelJS and Node ambient declarations.

```ts
type VaelOs = { platform: string };
type NodeOs = { platform(): string };
type RuntimeGlobals = {
  Vael?: { getBuiltInModule?(name: string): unknown };
  process?: { getBuiltinModule?(name: string): unknown };
};

export function runtimePlatform(): string | undefined {
  const host = globalThis as typeof globalThis & RuntimeGlobals;
  const os = host.Vael?.getBuiltInModule?.("vael:os") as VaelOs | undefined;
  if (typeof os?.platform === "string") return os.platform;

  const nodeOs = (host.Vael?.getBuiltInModule?.("node:os") ??
    host.process?.getBuiltinModule?.("node:os")) as NodeOs | undefined;
  const platform = typeof nodeOs?.platform === "function" ? nodeOs.platform() : undefined;
  return platform === "win32" ? "windows" : platform;
}
```

## Pre-Publish Verification

Run a dry-run publish from the package root before publishing to verify the static module graph passes JSR's external-import checks:

```sh
deno publish --dry-run
```

See the [Globals Reference](/modules/globals/#vaelbuiltinmodulemap) for the full `Vael.getBuiltInModule()` specifier map and [Project Setup](/guides/project-setup/) for `vael.jsonc` and `vjs types` configuration.
