const fs = require("fs");
const input = fs.readFileSync(0, "utf8").trim();
const n = Number(input);
let p = "";
for (let i = n; i > 0; i--) {
  p = "";
  for (let j = 0; j < i; j++) {
    p += "*";
  }
  console.log(p);
}
