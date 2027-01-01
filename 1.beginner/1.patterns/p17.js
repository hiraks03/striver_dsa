const fs = require("fs");
const input = fs.readFileSync(0, "utf8");
const n = Number(input);
p = "";
for (let i = 0; i < n; i++) {
  p = "";
  for (let j = 0; j < 2 * n - 1; j++) {
    p = "";
  }
  for (let k = n - i - 1; k > 0; k--) {
    p += " ";
  }
  for (let l = 1; l <= 2 * i + 1; l++) {
    p += String.fromCharCode(65);
  }
  console.log(p);
}
