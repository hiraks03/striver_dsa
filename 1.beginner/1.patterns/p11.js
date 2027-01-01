const fs = require("fs");
const input = fs.readFileSync(0, "utf8");
const n = Number(input);
let p = "";
for (let i = 0; i < n; i++) {
  p = "";
  for (let j = 0; j <= i; j++) {
    if ((i + j) % 2 === 0) {
      p += 1;
    } else {
      p += 0;
    }
  }
  console.log(p);
}
