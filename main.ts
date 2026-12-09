import fs from "fs";

const line = "Fry the seasoning packet in brown butter until it smells like toasted garlic, then toss in the drained noodles with a splash of starchy water until it shines and sizzles.";

const outDir = process.env.OUTPUT_DIR || "/output";
process.umask(0o022);
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = outDir + "/entry.txt";
fs.writeFileSync(outFile, line + "\n");
fs.chmodSync(outFile, 0o644);
