import fs from "fs";

export function writeFile(dir: string, content: any) {
  if (Array.isArray(content)) {
    content.forEach((c) => {
      fs.writeFileSync(dir, `${c}`, { flag: "a+" });
    });
  }
  fs.writeFileSync(dir, `${content}`, "utf8"); // Save the file
}

export function ReadFile(dir: string) {
  return fs.readFileSync(dir, "utf8").replace(/\r?\n$/, "");
}
