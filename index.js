#!/usr/bin/env node

const me = {
  name: "Himanshu Bisht",
  work: "Software Engineer",
  links: {
    GitHub: "https://github.com/Himanshu4922",
    LinkedIn: "https://www.linkedin.com/in/himanshu-bisht-900a3b247/",
  },
};

const banner = [
  "██╗  ██╗██╗███╗   ███╗ █████╗ ███╗   ██╗███████╗██╗  ██╗██╗   ██╗",
  "██║  ██║██║████╗ ████║██╔══██╗████╗  ██║██╔════╝██║  ██║██║   ██║",
  "███████║██║██╔████╔██║███████║██╔██╗ ██║███████╗███████║██║   ██║",
  "██╔══██║██║██║╚██╔╝██║██╔══██║██║╚██╗██║╚════██║██╔══██║██║   ██║",
  "██║  ██║██║██║ ╚═╝ ██║██║  ██║██║ ╚████║███████║██║  ██║╚██████╔╝",
  "╚═╝  ╚═╝╚═╝╚═╝     ╚═╝╚═╝  ╚═╝╚═╝  ╚═══╝╚══════╝╚═╝  ╚═╝ ╚═════╝ ",
];

const live = Boolean(process.stdout.isTTY);

const color = (code) => (text) => (live ? `\x1b[${code}m${text}\x1b[0m` : text);
const green = color("92");
const dark = color("32");
const grey = color("90");
const white = color("1;97");

const write = (text) => process.stdout.write(text);
const sleep = (ms) => new Promise((done) => setTimeout(done, live ? ms : 0));

async function type(text, paint, speed = 12) {
  for (const letter of text) {
    write(paint(letter));
    await sleep(speed);
  }
}

async function step(name, value) {
  await type(`  > ${name} ${".".repeat(12 - name.length)} `, dark);
  await sleep(120);
  write(green(value) + "\n");
}

async function decode(lines) {
  const symbols = "01<>/\\{}[]#$%&*+=";
  const random = () => symbols[Math.floor(Math.random() * symbols.length)];
  const width = lines[0].length;

  for (let done = 0; done < width; done += 3) {
    for (const line of lines) {
      const ready = line.slice(0, done);
      const hidden = line.slice(done).replace(/[^ ]/g, random);
      write("  " + green(ready) + dark(hidden) + "\n");
    }
    await sleep(45);
    write(`\x1b[${lines.length}A`);
  }
  for (const line of lines) write("  " + green(line) + "\n");
}

async function main() {
  const place = __dirname.includes("_npx") ? "npx cache" : "local folder";

  write("\n");
  await step("bin", "command -> index.js");
  await step("files", place);
  await step("shebang", "run with node");
  await step("node", `${process.version}, process ${process.pid}`);
  await step("v8", process.versions.v8);
  await step("status", "ACCESS GRANTED");
  write("\n");

  const fits = process.stdout.columns >= banner[0].length + 4;
  if (live && fits) await decode(banner);
  else write("  " + white(me.name.toUpperCase()) + "\n");

  write("\n  ");
  await type(`${me.name} // ${me.work}`, white, 25);
  write("\n\n");

  for (const [site, url] of Object.entries(me.links)) {
    write(`  ${grey(site.padEnd(10))}${green(url)}\n`);
    await sleep(150);
  }
  write("\n");
}

if (live) {
  write("\x1b[?25l");
  process.on("exit", () => write("\x1b[?25h"));
  process.on("SIGINT", () => process.exit(130));
}

main();
