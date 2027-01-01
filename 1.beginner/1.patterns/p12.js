const fs = require("fs");
const input = fs.readFileSync(0, "utf8");
const n = Number(input);
let p = "";
for (let i = n; i > 0; i--) {
  p = "";
  for (let j = 1; j <= n - i + 1; j++) {
    p += j;
  }
  for (let k = 2 * i - 2; k > 0; k--) {
    p += " ";
  }
  for (let l = n - i + 1; l > 0; l--) {
    p += l;
  }
  console.log(p);
}
