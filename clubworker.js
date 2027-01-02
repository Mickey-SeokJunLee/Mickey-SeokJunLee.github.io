// Runs the club head detector beside the page. Ending the worker gives all of its memory back, which a page cannot do.
// Gets { start } once, then pictures (RGBA bytes, 640 x 640) one at a time; answers { ready }, { scores, boxes } or { error }.
const SIZE = 640;
let ort;
let session;
const input = new Float32Array(3 * SIZE * SIZE);

async function start() {
  const base = `${self.location.origin}/club/`;
  ort = await import(`${base}ort.webgpu.min.mjs`);
  ort.env.wasm.wasmPaths = base;
  ort.env.wasm.numThreads = 1;
  const file = await fetch(`${base}head.onnx`);
  if (!file.ok) throw new Error(`club model: ${file.status}`);
  session = await ort.InferenceSession.create(await file.arrayBuffer(), { executionProviders: ['webgpu'] });
  return { ready: true };
}

async function look(data) {
  const n = SIZE * SIZE;
  for (let i = 0; i < n; i++) for (let c = 0; c < 3; c++) input[c * n + i] = data[4 * i + c] / 255;
  const out = await session.run({ image: new ort.Tensor('float32', input, [1, 3, SIZE, SIZE]) }, ['scores', 'boxes']);
  return { scores: out.scores.data, boxes: out.boxes.data };
}

self.onmessage = (e) => {
  (e.data.start ? start() : look(e.data)).then((r) => self.postMessage(r), (err) => self.postMessage({ error: String(err) }));
};
