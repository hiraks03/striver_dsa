const fs = require("fs");
const input = fs.readFileSync(0, "utf8");
const n = Number(input);
let p = "";
for (let i = 0; i < n; i++) {
  let count = 65;
  let count2 = 64 + i;
  p = "";
  for (let k = n - i - 1; k > 0; k--) {
    p += " ";
  }
  for (let l = 1; l <= i + 1; l++) {
    p += String.fromCharCode(count);
    count++;
  }
  for (let m = 0; m < i; m++) {
    p += String.fromCharCode(count2);
    count2--;
  }
  console.log(p);
}
