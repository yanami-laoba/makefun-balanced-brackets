import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const name = readdirSync("/input")[0];
const text = readFileSync("/input/" + name, "utf8");
const lines = text.split("\n");
lines.pop();
const match: Record<string, string> = { ")": "(", "]": "[", "}": "{" };
const verdicts = lines.map((line) => {
  const stack: string[] = [];
  for (const ch of line) {
    if (ch === "(" || ch === "[" || ch === "{") stack.push(ch);
    else if (ch === ")" || ch === "]" || ch === "}") {
      if (stack.pop() !== match[ch]) return "false";
    }
  }
  return stack.length === 0 ? "true" : "false";
});
writeFileSync("/output/" + name.replace(/\.in$/, ".out"), verdicts.join("\n") + "\n");
