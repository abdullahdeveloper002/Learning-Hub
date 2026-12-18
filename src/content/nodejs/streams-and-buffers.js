import { ask } from "@/content/ask";

const lesson = {
  id: "streams-and-buffers",
  title: "Streams and buffers",
  minutes: 9,
  body: [
    { definition: "A stream handles data in small pieces, one after another, instead of loading all of it at once. A Buffer is a block of raw bytes in memory, and it is the form those pieces usually have." },
    "`readFile` loads the whole file into memory. That is fine for a small settings file. For a 2 GB video it needs 2 GB of memory. A stream reads a piece, passes it on and reads the next one. Memory use stays small, however big the file is.",
    {
      flow: ["File on disk", "Read stream", "Write stream", "New file"],
      via: ["chunk", "chunk", "chunk"],
      caption: "A stream moves the data in pieces called chunks, so the whole file is never in memory at once.",
    },

    { heading: "Buffers: raw bytes" },
    "A byte is a number from 0 to 255. Files and network messages are rows of bytes. A Buffer holds such a row. `Buffer` works everywhere in Node.js without an import.",
    {
      code: `const buffer = Buffer.from("Hi");

console.log(buffer);
console.log(buffer.length);
console.log(buffer[0]);
console.log(buffer.toString());`,
      output: "<Buffer 48 69>\n2\n72\nHi",
    },
    {
      cells: ["48", "69"],
      under: ["H", "i"],
      caption: "The text `Hi` as two bytes. Node.js shows bytes in hexadecimal: `48` is the number 72, the code of the letter H.",
    },
    "The number of bytes is not always the number of letters. In UTF-8, the usual encoding for text, the letter `é` takes two bytes.",
    {
      code: `const word = "café";

console.log(word.length);
console.log(Buffer.from(word).length);`,
      output: "4\n5",
    },

    { heading: "Reading with a stream" },
    "The file `big.log` in this example holds 200,000 bytes. You can make it with `await writeFile(\"big.log\", \"x\".repeat(200000));`. `createReadStream` opens it as a stream. A `for await` loop takes one chunk each turn and waits for the next.",
    {
      code: `import { createReadStream } from "node:fs";

const stream = createReadStream("big.log");

let count = 0;
for await (const chunk of stream) {
  count += 1;
  console.log(\`Chunk \${count}: \${chunk.length} bytes\`);
}
console.log("Done");`,
      output: "Chunk 1: 65536 bytes\nChunk 2: 65536 bytes\nChunk 3: 65536 bytes\nChunk 4: 3392 bytes\nDone",
    },
    "Each chunk is a Buffer. A file stream gives chunks of 65,536 bytes, which is 64 KB. The last chunk holds what is left. A stream is also an event emitter, and older code reads it with events: `data` for each chunk, `end` when there is no more, `error` when something fails.",
    {
      code: `import { createReadStream } from "node:fs";

const stream = createReadStream("big.log");

stream.on("data", (chunk) => console.log(\`Got \${chunk.length} bytes\`));
stream.on("end", () => console.log("No more data"));
stream.on("error", (error) => console.log("Could not read:", error.code));`,
      output: "Got 65536 bytes\nGot 65536 bytes\nGot 65536 bytes\nGot 3392 bytes\nNo more data",
    },

    { heading: "Writing with a stream" },
    "`createWriteStream` opens a file for writing. `write` adds a piece. `end` adds a last piece, if you give one, and closes the file. The `finish` event tells you that everything has been written.",
    {
      code: `import { createWriteStream } from "node:fs";

const stream = createWriteStream("visits.log");

stream.write("Sara opened the page\\n");
stream.write("Omar opened the page\\n");
stream.end("Last line\\n");

stream.on("finish", () => {
  console.log("All written");
});`,
      output: "All written",
    },

    { heading: "Connecting streams: pipeline" },
    "`pipeline` connects a read stream to a write stream. It returns a promise that is done when all the data has moved. If any part fails, the promise rejects and every stream is closed. This copies a file of any size with little memory.",
    {
      code: `import { createReadStream, createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";

await pipeline(
  createReadStream("big.log"),
  createWriteStream("copy.log"),
);

console.log("Copy finished");`,
      output: "Copy finished",
    },
    "You can put a stream in the middle that changes the data on its way. `createGzip` from `node:zlib` is one: it compresses whatever passes through.",
    {
      code: `import { createReadStream, createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import { createGzip } from "node:zlib";

await pipeline(
  createReadStream("big.log"),
  createGzip(),
  createWriteStream("big.log.gz"),
);

console.log("Compressed");`,
      output: "Compressed",
    },
    {
      table: [
        ["Kind of stream", "What it does", "Example"],
        ["Readable", "You read data from it", "`createReadStream`"],
        ["Writable", "You write data to it", "`createWriteStream`, `process.stdout`"],
        ["Transform", "Changes data that passes through", "`createGzip`"],
        ["Duplex", "Readable and writable at once", "A network connection"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using `readFile` on a very large file. The whole file must fit in memory. Use a stream.",
        "Forgetting `stream.end()` on a write stream. The file stays open and `finish` never comes.",
        "Counting letters when you need bytes. `\"café\".length` is 4, but the text takes 5 bytes.",
        "Connecting streams with the older `a.pipe(b)` and no error handling. `pipeline` reports the error and closes every stream.",
      ],
    },
  ],
  quiz: [
    ask("Why use a stream to read a very large file?", ["It reads the file piece by piece, so memory use stays small", "It makes the file smaller on the disk", "It is the only way to read a file in Node.js"], 0, "`readFile` needs the whole file in memory. A stream holds only a chunk at a time."),
    ask("What is a Buffer?", ["A kind of package", "A block of raw bytes in memory", "A text file"], 1, "Chunks of a stream are usually Buffers. `toString()` turns one into text."),
    ask("What does `pipeline` do?", ["Deletes a stream", "Turns a Buffer into text", "Connects streams and reports when the data has moved or something failed"], 2, "Its promise is done when all data has passed, and rejects on an error."),
    ask("What does `Buffer.from(\"Hi\").length` give?", ["`1`", "`2`", "`72`"], 1, "The two letters take one byte each."),
  ],
};

export default lesson;
