/* Periksa bank soal sebelum dibagikan:  node tools/cek-soal.js */
const path = require("path");

global.window = {};
try {
  require(path.join(__dirname, "..", "data", "questionsData.js"));
} catch (e) {
  console.error("questionsData.js salah penulisan:\n");
  console.error(e.stack.split("\n").slice(0, 5).join("\n"));
  process.exit(1);
}

const { periksa } = require(path.join(__dirname, "..", "js", "core", "validator.js"));
const { valid, masalah } = periksa(window.TOEFL.data);

Object.entries(valid).forEach(([section, daftar]) => console.log(`${section}: ${daftar.length} soal valid`));
if (masalah.length) {
  console.error("\nPerlu diperbaiki:\n- " + masalah.join("\n- "));
  process.exit(1);
}
console.log("\nSemua soal lolos.");
