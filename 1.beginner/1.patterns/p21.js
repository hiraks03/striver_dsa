const fs = require("fs");
const input = fs.readFileSync(0, "utf8");
const n = Number(input);
let p = "";
for (let i = 0; i < n; i++) {
  p = "";
  if (i === 0 || i === n - 1) {
    for (let j = 0; j < n; j++) {
      p += "*";
    }
  } else {
    p += "*";
    for (let j = 0; j < n - 2; j++) {
      p += " ";
    }
    p += "*";
  }
  console.log(p);
}
