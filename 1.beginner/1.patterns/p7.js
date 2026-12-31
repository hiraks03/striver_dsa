const fs = require("fs");
const input = fs.readFileSync(0, "utf8").trim();
const n = Number(input);
let p = "";
for (let i = 0; i < n; i++) {
  p = "";
  for (let j = n - 1 - i; j >= 0; j--) {
    p += " ";
  }
  for (let k = 0; k < 2 * i + 1; k++) {
    p += "*";
  }
  console.log(p);
}
