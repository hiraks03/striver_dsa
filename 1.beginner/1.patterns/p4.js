const fs = require("fs");
const input = fs.readFileSync(0, "utf8").trim();
const n = Number(input);
let p = "";
for (let i = 1; i <= n; i++) {
  p = "";
  for (let j = 1; j <= i; j++) {
    p += i;
  }
  console.log(p);
}
