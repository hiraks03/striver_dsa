const fs = require("fs");
const input = fs.readFileSync(0, "utf8");
const n = Number(input);
let p = "";
for (let i = 0; i < n; i++) {
  p += "*";
  console.log(p);
}
