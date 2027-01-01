const fs = require("fs");
const input = fs.readFileSync(0, "utf8");
const n = Number(input);
let p = "";
for (let i = n; i > 0; i--) {
  p = "";
  let count = 65;
  for (let j = 0; j < i; j++) {
    p += String.fromCharCode(count);
    count++;
  }
  console.log(p);
}
