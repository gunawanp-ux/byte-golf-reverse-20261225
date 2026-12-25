const fs = require("fs");
const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "utf8");
const lines = text.split("\n");
if (text.endsWith("\n")) lines.pop();
const reversed = lines.map((line) => [...line].reverse().join(""));
fs.writeFileSync("/output/" + name.replace(/.in$/, ".out"),
  text ? reversed.join("\n") + "\n" : "");
