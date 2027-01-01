const fs = require("fs");
const input = fs.readFileSync(0, "utf8");
const n = Number(input);
let p = "";
let count = 65;
for (let i = 0; i < n; i++) {
  p = "";
  for (let j = 0; j <= i; j++) {
    p += String.fromCharCode(count + i);
  }
  console.log(p);
}
