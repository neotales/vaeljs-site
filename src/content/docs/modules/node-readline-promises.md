---
title: "node:readline/promises"
description: "Node-compatible promise-based readline interface and buffered cursor helper (`node:readline/promises`)."
---

Node-compatible promise-based readline interface and buffered cursor helper
(`node:readline/promises`).

Available in `vjs` only (not available in `vjs-lite`). Enabled by default
unless `--no-node-compat` is passed.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:readline/promises"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default in <code>vjs</code>; absent in <code>vjs-lite</code>; disable with <code>--no-node-compat</code>)</div>

</div>

## Example

```ts
import { createInterface } from "node:readline/promises";

const rl = createInterface({ input: someReadableStream });
const answer = await rl.question("Continue? ");
rl.close();
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#createinterface"><div class="vael-api-toc-name"><code>createInterface</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Create a new promise-based <code>readline/promises.Interface</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#interface"><div class="vael-api-toc-name"><code>Interface</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Promise-based line-reading interface returned by <code>readline/promises.createInterface()</code>.</div></a>
<a class="vael-api-toc-item" href="#readline"><div class="vael-api-toc-name"><code>Readline</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Buffered ANSI cursor and screen-clearing helper whose operations flush on <code>commit()</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#readlineoptions"><div class="vael-api-toc-name"><code>ReadLineOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>readline/promises.createInterface()</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#asynccompleter"><div class="vael-api-toc-name"><code>AsyncCompleter</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Tab-completion callback returning <code>[completions, substring]</code> synchronously or via <code>Promise</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Default export object providing the <code>node:readline/promises</code> API.</div></a>
</div></div>
</div>

## Functions

### createInterface

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createInterface(
  input: import(<span class="vael-tok-str">&quot;node:readline&quot;</span>).ReadlineInputStream,
  output?: import(<span class="vael-tok-str">&quot;node:readline&quot;</span>).ReadlineOutputStream,
  completer?: <a class="vael-type-link" href="#asynccompleter">AsyncCompleter</a>,
  terminal?: <span class="vael-tok-kw">boolean</span>,
): <a class="vael-type-link" href="#interface">Interface</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createInterface(options: <a class="vael-type-link" href="#readlineoptions">ReadLineOptions</a>): <a class="vael-type-link" href="#interface">Interface</a>;</code></pre>

Create a new promise-based `readline/promises.Interface`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>createInterface(input, output?, completer?, terminal?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>input</code></td><td><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;node:readline&quot;</span>).ReadlineInputStream</code></td><td>Readable stream to consume.</td></tr><tr><td><code>output</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;node:readline&quot;</span>).ReadlineOutputStream</code></td><td>Optional writable stream.</td></tr><tr><td><code>completer</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#asynccompleter">AsyncCompleter</a></code></td><td>Optional sync or async tab-completion callback.</td></tr><tr><td><code>terminal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Treat streams as TTY when <code>true</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#interface">Interface</a></code> — New promise-based <code>Interface</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>createInterface(options)</code></div><p>Create a new promise-based <code>readline/promises.Interface</code> from <code>options</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#readlineoptions">ReadLineOptions</a></code></td><td>Interface configuration.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#interface">Interface</a></code> — New promise-based <code>Interface</code>.</div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import process from "node:process";
import { createInterface } from "node:readline/promises";

const rl = createInterface(process.stdin, process.stdout);
const answer = await rl.question("Proceed? ");
rl.close();
```

```ts
import process from "node:process";
import { createInterface } from "node:readline/promises";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
  completer: async (line) => [["help", "exit"].filter((c) => c.startsWith(line)), line],
});
rl.close();
```

## Classes

### Interface

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Interface {
  <span class="vael-tok-kw">readonly</span> terminal: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> line: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> cursor: <span class="vael-tok-kw">number</span>;
  getPrompt(): <span class="vael-tok-kw">string</span>;
  setPrompt(prompt: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  prompt(preserveCursor?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">void</span>;
  question(
      query: <span class="vael-tok-kw">string</span>,
      options?: { signal?: import(<span class="vael-tok-str">&quot;node:readline&quot;</span>).AbortSignalLike },
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
  pause(): <span class="vael-tok-kw">this</span>;
  resume(): <span class="vael-tok-kw">this</span>;
  close(): <span class="vael-tok-kw">void</span>;
  write(data: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>, key?: import(<span class="vael-tok-str">&quot;node:readline&quot;</span>).Key): <span class="vael-tok-kw">void</span>;
  getCursorPos(): import(<span class="vael-tok-str">&quot;node:readline&quot;</span>).CursorPos;
  on(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  once(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  off(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  emit(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">boolean</span>;
  [Symbol.asyncIterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
  [Symbol.dispose](): <span class="vael-tok-kw">void</span>;
}</code></pre>

Promise-based line-reading interface returned by `readline/promises.createInterface()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>terminal</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> if the interface is operating in TTY mode.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>line</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Current buffered line text.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>cursor</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Current cursor offset within <code>line</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Interface.getPrompt

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>getPrompt(): <span class="vael-tok-kw">string</span>;</code></pre>

Return the current prompt string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import process from "node:process";
import { createInterface } from "node:readline/promises";

const rl = createInterface({ input: process.stdin, prompt: "sql> " });
console.log(rl.getPrompt()); // "sql> "
rl.close();
```

#### Interface.setPrompt

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>setPrompt(prompt: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Set the prompt string rendered by `prompt()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>prompt</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import process from "node:process";
import { createInterface } from "node:readline/promises";

const rl = createInterface({ input: process.stdin, output: process.stdout });
rl.setPrompt("prompt> ");
rl.prompt();
```

#### Interface.prompt

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>prompt(preserveCursor?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Write the configured prompt to `output` and await user input.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>preserveCursor</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import process from "node:process";
import { createInterface } from "node:readline/promises";

const rl = createInterface({ input: process.stdin, output: process.stdout, prompt: "> " });
rl.prompt(true);
```

#### Interface.question

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>question(
  query: <span class="vael-tok-kw">string</span>,
  options?: { signal?: import(<span class="vael-tok-str">&quot;node:readline&quot;</span>).AbortSignalLike },
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Display `query` as a prompt and resolve with the user's answer line.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>query</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Prompt text written to <code>output</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ signal?: import(<span class="vael-tok-str">&quot;node:readline&quot;</span>).AbortSignalLike }</code></td><td>Optional abort signal configuration.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code> — Promise resolving to the entered line string.</div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import process from "node:process";
import { createInterface } from "node:readline/promises";

const rl = createInterface({ input: process.stdin, output: process.stdout });
const name = await rl.question("Your name? ");
console.log(name);
rl.close();
```

```ts
import process from "node:process";
import { createInterface } from "node:readline/promises";

const ac = new AbortController();
const rl = createInterface({ input: process.stdin, output: process.stdout });
const answer = await rl.question("Continue? ", { signal: ac.signal });
rl.close();
```

#### Interface.pause

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>pause(): <span class="vael-tok-kw">this</span>;</code></pre>

Pause reading from `input`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import process from "node:process";
import { createInterface } from "node:readline/promises";

const rl = createInterface({ input: process.stdin });
rl.pause();
```

#### Interface.resume

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>resume(): <span class="vael-tok-kw">this</span>;</code></pre>

Resume reading from `input`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import process from "node:process";
import { createInterface } from "node:readline/promises";

const rl = createInterface({ input: process.stdin });
rl.pause().resume();
```

#### Interface.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>close(): <span class="vael-tok-kw">void</span>;</code></pre>

Close the interface and release ownership of `input` and `output`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import process from "node:process";
import { createInterface } from "node:readline/promises";

const rl = createInterface({ input: process.stdin });
rl.close();
```

#### Interface.write

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>write(data: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>, key?: import(<span class="vael-tok-str">&quot;node:readline&quot;</span>).Key): <span class="vael-tok-kw">void</span>;</code></pre>

Simulate writing `data` or `key` input to the interface.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>key</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;node:readline&quot;</span>).Key</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import process from "node:process";
import { createInterface } from "node:readline/promises";

const rl = createInterface({ input: process.stdin, output: process.stdout });
rl.write("status\n");
rl.close();
```

#### Interface.getCursorPos

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>getCursorPos(): import(<span class="vael-tok-str">&quot;node:readline&quot;</span>).CursorPos;</code></pre>

Return the current prompt cursor `{ rows, cols }`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;node:readline&quot;</span>).CursorPos</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import process from "node:process";
import { createInterface } from "node:readline/promises";

const rl = createInterface({ input: process.stdin, output: process.stdout });
console.log(rl.getCursorPos());
rl.close();
```

#### Interface.on

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>on(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register an event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import process from "node:process";
import { createInterface } from "node:readline/promises";

const rl = createInterface({ input: process.stdin });
rl.on("line", (line) => console.log(line));
```

#### Interface.once

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>once(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register a one-time event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import process from "node:process";
import { createInterface } from "node:readline/promises";

const rl = createInterface({ input: process.stdin });
rl.once("close", () => console.log("closed"));
```

#### Interface.off

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>off(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Remove an event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import process from "node:process";
import { createInterface } from "node:readline/promises";

const rl = createInterface({ input: process.stdin });
const onLine = (line: string) => console.log(line);
rl.on("line", onLine).off("line", onLine);
```

#### Interface.emit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>emit(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously emit an event.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import process from "node:process";
import { createInterface } from "node:readline/promises";

const rl = createInterface({ input: process.stdin });
rl.on("pause", () => console.log("paused"));
rl.emit("pause");
```

#### Interface.[Symbol.asyncIterator]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>[Symbol.asyncIterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Iterate asynchronously over input lines.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import process from "node:process";
import { createInterface } from "node:readline/promises";

const rl = createInterface({ input: process.stdin });
for await (const line of rl) {
  console.log(line);
}
```

#### Interface.[Symbol.dispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>[Symbol.dispose](): <span class="vael-tok-kw">void</span>;</code></pre>

Close the interface when disposed via `using`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import process from "node:process";
import { createInterface } from "node:readline/promises";

{
  using rl = createInterface({ input: process.stdin });
  rl.setPrompt("> ");
}
```

### Readline

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Readline {
  <span class="vael-tok-kw">constructor</span>(
      stream: import(<span class="vael-tok-str">&quot;node:readline&quot;</span>).ReadlineOutputStream,
      options?: { autoCommit?: <span class="vael-tok-kw">boolean</span> },
    );
  clearLine(dir: import(<span class="vael-tok-str">&quot;node:readline&quot;</span>).Direction): <span class="vael-tok-kw">this</span>;
  clearScreenDown(): <span class="vael-tok-kw">this</span>;
  commit(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  cursorTo(x: <span class="vael-tok-kw">number</span>, y?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">this</span>;
  moveCursor(dx: <span class="vael-tok-kw">number</span>, dy: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">this</span>;
  rollback(): <span class="vael-tok-kw">this</span>;
}</code></pre>

Buffered ANSI cursor and screen-clearing helper whose operations flush on `commit()`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(
  stream: import(<span class="vael-tok-str">&quot;node:readline&quot;</span>).ReadlineOutputStream,
  options?: { autoCommit?: <span class="vael-tok-kw">boolean</span> },
);</code></pre>

Construct a `Readline` command buffer bound to `stream`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>stream</code></td><td><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;node:readline&quot;</span>).ReadlineOutputStream</code></td><td>Target writable TTY stream.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ autoCommit?: <span class="vael-tok-kw">boolean</span> }</code></td><td>Optional <code>{ autoCommit }</code> configuration.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import process from "node:process";
import { Readline } from "node:readline/promises";

const rl = new Readline(process.stdout);
rl.cursorTo(0, 0).clearScreenDown();
await rl.commit();
```

<div class="vael-api-sublabel">Methods</div>

#### Readline.clearLine

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>clearLine(dir: import(<span class="vael-tok-str">&quot;node:readline&quot;</span>).Direction): <span class="vael-tok-kw">this</span>;</code></pre>

Queue clearing the current line in direction `dir`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>dir</code></td><td><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;node:readline&quot;</span>).Direction</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import process from "node:process";
import { Readline } from "node:readline/promises";

const rl = new Readline(process.stdout);
await rl.clearLine(0).commit();
```

#### Readline.clearScreenDown

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>clearScreenDown(): <span class="vael-tok-kw">this</span>;</code></pre>

Queue clearing the screen downward from the cursor.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import process from "node:process";
import { Readline } from "node:readline/promises";

const rl = new Readline(process.stdout);
await rl.clearScreenDown().commit();
```

#### Readline.commit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>commit(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Flush all queued cursor and clear operations to `stream`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import process from "node:process";
import { Readline } from "node:readline/promises";

const rl = new Readline(process.stdout);
rl.cursorTo(0).clearLine(1);
await rl.commit();
```

#### Readline.cursorTo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>cursorTo(x: <span class="vael-tok-kw">number</span>, y?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Queue moving the cursor to absolute coordinates `(x, y)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>x</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>y</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import process from "node:process";
import { Readline } from "node:readline/promises";

const rl = new Readline(process.stdout);
await rl.cursorTo(10, 2).commit();
```

#### Readline.moveCursor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>moveCursor(dx: <span class="vael-tok-kw">number</span>, dy: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Queue moving the cursor relatively by `(dx, dy)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>dx</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>dy</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import process from "node:process";
import { Readline } from "node:readline/promises";

const rl = new Readline(process.stdout);
await rl.moveCursor(0, -1).commit();
```

#### Readline.rollback

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>rollback(): <span class="vael-tok-kw">this</span>;</code></pre>

Discard all uncommitted operations from the internal queue.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import process from "node:process";
import { Readline } from "node:readline/promises";

const rl = new Readline(process.stdout);
rl.clearScreenDown().rollback();
```

## Interfaces

### ReadLineOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ReadLineOptions {
  input: import(<span class="vael-tok-str">&quot;node:readline&quot;</span>).ReadlineInputStream;
  output?: import(<span class="vael-tok-str">&quot;node:readline&quot;</span>).ReadlineOutputStream;
  completer?: <a class="vael-type-link" href="#asynccompleter">AsyncCompleter</a>;
  terminal?: <span class="vael-tok-kw">boolean</span>;
  history?: <span class="vael-tok-kw">string</span>[];
  historySize?: <span class="vael-tok-kw">number</span>;
  removeHistoryDuplicates?: <span class="vael-tok-kw">boolean</span>;
  prompt?: <span class="vael-tok-kw">string</span>;
  crlfDelay?: <span class="vael-tok-kw">number</span>;
  escapeCodeTimeout?: <span class="vael-tok-kw">number</span>;
  tabSize?: <span class="vael-tok-kw">number</span>;
  signal?: import(<span class="vael-tok-str">&quot;node:readline&quot;</span>).AbortSignalLike;
}</code></pre>

Options accepted by `readline/promises.createInterface()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>input</code> </td><td><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;node:readline&quot;</span>).ReadlineInputStream</code></td><td>Readable stream to consume line-by-line.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>output</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;node:readline&quot;</span>).ReadlineOutputStream</code></td><td>Optional writable stream for prompts and echoed input.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>completer</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#asynccompleter">AsyncCompleter</a></code></td><td>Optional sync or async tab-completion callback.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>terminal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Treat <code>input</code>/<code>output</code> as a TTY when <code>true</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>history</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td>Initial history entries (most recent first).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>historySize</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum number of retained history lines (default <code>30</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>removeHistoryDuplicates</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Omit consecutive duplicate lines from history when <code>true</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>prompt</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Prompt string displayed by <code>prompt()</code> (default <code>&quot;&gt; &quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>crlfDelay</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Delay in milliseconds before processing standalone <code>\r</code> as a line ending.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>escapeCodeTimeout</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Timeout in milliseconds for multi-byte escape sequences.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>tabSize</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of spaces used for tab-completion formatting.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;node:readline&quot;</span>).AbortSignalLike</code></td><td>Optional abort signal closing the interface when aborted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

## Type Aliases

### AsyncCompleter

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> AsyncCompleter = (
  line: <span class="vael-tok-kw">string</span>,
) =&gt; [<span class="vael-tok-kw">string</span>[], <span class="vael-tok-kw">string</span>] | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;[<span class="vael-tok-kw">string</span>[], <span class="vael-tok-kw">string</span>]&gt;;</code></pre>

Tab-completion callback returning `[completions, substring]` synchronously
or via `Promise`.

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> _default: {
  <span class="vael-tok-cmt">/** Promise-based `Interface` constructor. @since 0.0.0-alpha.2 */</span>
  Interface: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#interface">Interface</a>;
  <span class="vael-tok-cmt">/** Buffered `Readline` cursor helper constructor. @since 0.0.0-alpha.2 */</span>
  Readline: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#readline">Readline</a>;
  <span class="vael-tok-cmt">/** Create a promise-based `Interface`. @since 0.0.0-alpha.2 */</span>
  createInterface: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createinterface">createInterface</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

Default export object providing the `node:readline/promises` API.
