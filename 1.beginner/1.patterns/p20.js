const fs = require("fs");
const input = fs.readFileSync(0, "utf8");
const n = Number(input);
let p = "";
for (let i = 0; i < n; i++) {
  p = "";
  for (let j = 0; j <= i; j++) {
    p += "*";
  }
  for (let k = (n - i) * 2 - 2; k > 0; k--) {
    p += " ";
  }
  for (let l = 0; l <= i; l++) {
    p += "*";
  }
  console.log(p);
}
let p2 = "";
for (let i = 1; i < n; i++) {
  p2 = "";
  for (let j = n - i; j > 0; j--) {
    p2 += "*";
  }
  for (let k = 0; k < 2 * i; k++) {
    p2 += " ";
  }
  for (let l = n - i; l > 0; l--) {
    p2 += "*";
  }
  console.log(p2);
}
