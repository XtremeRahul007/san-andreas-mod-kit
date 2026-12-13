import fs from "node:fs";
import path from "node:path";

const buildDir = path.resolve("build-clangd");
const srcDb = path.join(buildDir, "compile_commands.json");

if (!fs.existsSync(srcDb)) {
  console.error(
    `Missing ${srcDb}. Ensure set(CMAKE_EXPORT_COMPILE_COMMANDS ON) is set in CMakeLists.txt.`,
  );
  process.exit(1);
}

fs.copyFileSync(srcDb, path.resolve("compile_commands.json"));

const db = JSON.parse(fs.readFileSync(srcDb, "utf8"));
const cmd = db[0]?.command || "";

const flags = [...cmd.matchAll(/(?:^|\s)[-/]([ID])\s*([^\s"]+|"[^"]+")/g)].map(
  (m) => {
    const kind = m[1];
    const val = m[2].replace(/^"|"$/g, "").replace(/\\/g, "/");
    return `-${kind}${val}`;
  },
);

const unique = [
  ...new Set(["--target=i686-pc-windows-msvc", "-std=c++23", ...flags]),
];
const lines = [
  "CompileFlags:",
  "  CompilationDatabase: build-clangd",
  "  Add:",
  ...unique.map((f) => `    - "${f.replace(/"/g, '\\"')}"`),
  "",
];

fs.writeFileSync(path.resolve(".clangd"), lines.join("\n"), "utf8");
console.log(
  `Synced .clangd with ${flags.length} -I/-D flags from compile_commands.json.`,
);
