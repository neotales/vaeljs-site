import init, { playground_info, run_playground } from "/playground/wasm/vaeljs_playground_wasm.js";

let initPromise = null;
let cachedModule = null;
let tainted = false;

async function ensureWasmReady() {
  if (tainted) {
    throw new Error("Worker runtime tainted; respawn required");
  }
  if (!initPromise) {
    initPromise = (async () => {
      if (!cachedModule) {
        const res = await fetch("/playground/wasm/vaeljs_playground_wasm_bg.wasm");
        if (!res.ok) {
          throw new Error(`Failed to fetch Wasm (${res.status} ${res.statusText})`);
        }
        const bytes = await res.arrayBuffer();
        cachedModule = await WebAssembly.compile(bytes);
      }
      await init({ module_or_path: cachedModule });
    })().catch((err) => {
      initPromise = null;
      throw err;
    });
  }
  await initPromise;
}

self.addEventListener("message", async (event) => {
  const msg = event.data;
  if (!msg || typeof msg !== "object") return;
  const { id, type, payload } = msg;

  if (tainted) {
    self.postMessage({
      id,
      ok: false,
      trapped: true,
      error: "Worker runtime tainted; respawn required",
      durationMs: 0,
    });
    return;
  }

  if (type === "info") {
    try {
      await ensureWasmReady();
      const raw = playground_info();
      self.postMessage({
        id,
        ok: true,
        info: JSON.parse(raw),
      });
    } catch (err) {
      tainted = true;
      self.postMessage({
        id,
        ok: false,
        trapped: true,
        error: String(err && err.message ? err.message : err),
      });
    }
    return;
  }

  if (type === "run") {
    const start = performance.now();
    try {
      await ensureWasmReady();
      const raw = run_playground(JSON.stringify(payload));
      const durationMs = Math.round((performance.now() - start) * 100) / 100;
      const result = JSON.parse(raw);
      self.postMessage({
        id,
        ok: true,
        result,
        durationMs,
      });
    } catch (err) {
      tainted = true;
      const durationMs = Math.round((performance.now() - start) * 100) / 100;
      self.postMessage({
        id,
        ok: false,
        trapped: true,
        error: String(err && err.message ? err.message : err),
        durationMs,
      });
    }
  }
});
