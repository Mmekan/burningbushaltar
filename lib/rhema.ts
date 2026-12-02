import fs from "node:fs";
import path from "node:path";

export function getRhema(): { message: string; scripture: string } {
  try {
    const file = path.join(process.cwd(), "content", "rhema.json");
    const list = JSON.parse(fs.readFileSync(file, "utf8")) as { message: string; scripture: string }[];
    if (!list.length) throw new Error("empty");
    return list[Math.floor(Math.random() * list.length)];
  } catch {
    return { message: "A word is being prepared for you.", scripture: "" };
  }
}