const fs = require("fs");
const input = fs.readFileSync(0, "utf8").trim();
const n = Number(input);
let p = "";
for (let i = 0; i < n; i++) {
  p = "";
  for (let j = n - 1 - i; j > 0; j--) {
    p += " ";
  }
  for (let k = 1; k <= 2 * i + 1; k++) {
    p += "*";
  }
  console.log(p);
}
let p2 = "";
for (let i = n; i > 0; i--) {
  p2 = "";
  for (let j = 0; j < n - i; j++) {
    p2 += " ";
  }
  for (let k = 2 * i - 1; k > 0; k--) {
    p2 += "*";
  }
  console.log(p2);
}
