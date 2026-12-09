import { mkdirSync as ensureFolder, writeFileSync as saveText } from "node:fs";

const opening = ["The toast ended,", "glasses still raised."].join(" ");
const spoken = '"I can\'t marry him."';
const entryText = `${opening} ${spoken}`;
const folder = "/output";
const destination = [folder, "entry.txt"].join("/");

ensureFolder(folder, { recursive: true });
saveText(destination, entryText.concat("\n"), "utf8");
