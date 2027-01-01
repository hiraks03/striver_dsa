const fs = require("fs");
const input = fs.readFileSync(0, "utf8");
const n = Number(input);
let p = "";
for (let i = 0; i < n; i++) {
  p = "";
  for (let j = 0; j <= i; j++) {
    p += "*";
  }
  console.log(p);
}
let p2 = "";
for (let i = n - 1; i > 0; i--) {
  p2 = "";
  for (let j = 0; j < i; j++) {
    p2 += "*";
  }
  console.log(p2);
}
