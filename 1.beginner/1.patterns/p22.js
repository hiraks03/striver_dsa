const fs = require("fs");
const input = fs.readFileSync(0, "utf8");
const n = Number(input);
for (let i = 0; i < 2 * n - 1; i++) {
  let p = "";
  for (let j = 0; j < 2 * n - 1; j++) {
    let top = i;
    let left = j;
    let bottom = 2 * n - 2 - i;
    let right = 2 * n - 2 - j;
    let min = Math.min(top, left, bottom, right);
    p += n - min + " ";
  }
  console.log(p);
}
