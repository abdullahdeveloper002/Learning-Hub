import { ask } from "@/content/ask";

const lesson = {
  id: "files",
  title: "Files",
  minutes: 14,
  body: [
    { definition: "A file keeps data after a program ends. Python can create, read and change files with `open()`." },
    "Real files live on a computer, so to work with them you need Python on your own machine. The playground has only a temporary file system in the browser's memory. You can practise there, but the files are not saved on your disk and are gone when you reload the page.",

    "While a program runs, its variables live in RAM, the computer's fast memory. They are gone when the program ends. A file is saved on a disk, so the data stays.",
    { flow: ["Your program", "write()", "File on disk", "read()", "Your program"], caption: "A program saves data to a file and reads it back" },
    {
      table: [
        ["Kind of file", "Holds", "Examples"],
        ["Text", "Characters you can read", "`.txt`, `.py`, `.csv`"],
        ["Binary", "Raw bytes", "`.jpg`, `.mp3`, `.dat`"],
      ],
    },

    "Watch the three steps of using a file, and then the shortcut with `with`.",
    {
      steps: {
        indexes: false,
        frames: [
          { cells: ["open", "read", "close"], note: "Working with a file has three steps: open it, use it, close it." },
          { cells: ["open", "read", "close"], mark: ["open"], note: "`f = open(\"notes.txt\")` asks the computer to open the file." },
          { cells: ["open", "read", "close"], done: ["open"], mark: ["read"], note: "`text = f.read()` reads the text that is in the file." },
          { cells: ["open", "read", "close"], done: ["open", "read"], mark: ["close"], note: "`f.close()` lets the file go. If you forget, some data may not be saved." },
          { cells: ["with open", "use the file", "closes by itself"], mark: ["closes by itself"], note: "`with open(...) as f:` does all three for you. The file closes by itself when the block ends." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "with open(path, mode, encoding=\"utf-8\") as file:\n    file.read()\n    file.write(text)" },
    {
      table: [
        ["Part", "What it means"],
        ["`with`", "Closes the file for you when the block ends"],
        ["`path`", "The name or location of the file"],
        ["`mode`", "What you want to do, such as `\"r\"` to read or `\"w\"` to write"],
        ["`encoding=\"utf-8\"`", "How characters are stored. It works for all languages"],
        ["`file`", "The name you use for the open file inside the block"],
      ],
    },

    { heading: "When to use files" },
    {
      list: [
        "To save results so you can use them tomorrow.",
        "To read a list of data that someone else made.",
        "To keep a log of what a program did.",
      ],
    },

    { heading: "Examples" },
    "Write a file, then read it back. `write()` does not add new lines, so add `\\n` yourself.",
    {
      code: `with open("notes.txt", "w", encoding="utf-8") as file:
    file.write("Buy rice\\n")
    file.write("Call Mum\\n")

with open("notes.txt", encoding="utf-8") as file:
    print(file.read(), end="")`,
      output: "Buy rice\nCall Mum",
    },
    "Mode `\"a\"` adds to the end. A `for` loop reads one line at a time.",
    {
      code: `with open("log.txt", "w", encoding="utf-8") as file:
    file.write("start\\n")

with open("log.txt", "a", encoding="utf-8") as file:
    file.write("stop\\n")

with open("log.txt", encoding="utf-8") as file:
    for number, line in enumerate(file, start=1):
        print(number, line.strip())`,
      output: "1 start\n2 stop",
    },
    "Reading a file that does not exist raises an error you can catch.",
    {
      code: `try:
    with open("missing-file.txt", encoding="utf-8") as file:
        print(file.read())
except FileNotFoundError:
    print("No such file yet.")`,
      output: "No such file yet.",
    },

    { heading: "Reading in parts" },
    "`read(2)` reads two characters. `readline()` reads up to the end of the line. Each call carries on where the last one stopped.",
    {
      code: `with open("this.txt", "w", encoding="utf-8") as file:
    file.write("Hello\\nWorld\\n")

with open("this.txt", encoding="utf-8") as file:
    print(file.read(2))
    print(file.readline().strip())
    print(file.readline().strip())`,
      output: "He\nllo\nWorld",
    },

    { heading: "Without with" },
    "You can also call `open()` and `close()` yourself. `open()` is a built-in function that takes the file name and the mode.",
    {
      code: `f = open("this.txt", "w", encoding="utf-8")
f.write("This is nice")
f.close()

f = open("this.txt", "r", encoding="utf-8")
print(f.read())
f.close()`,
      output: "This is nice",
    },

    { heading: "Copy, rename and delete" },
    "Copy a text file by reading it and writing the text to a new one. The `os` module renames and deletes files.",
    {
      code: `import os

with open("this.txt", "w", encoding="utf-8") as file:
    file.write("Keep me")

with open("this.txt", encoding="utf-8") as file:
    text = file.read()
with open("copy.txt", "w", encoding="utf-8") as file:
    file.write(text)

with open("copy.txt", encoding="utf-8") as file:
    print("Same content:", file.read() == text)

os.replace("copy.txt", "renamed_by_python.txt")
print(os.path.exists("renamed_by_python.txt"))

os.remove("renamed_by_python.txt")
print(os.path.exists("renamed_by_python.txt"))`,
      output: "Same content: True\nTrue\nFalse",
    },
    "Opening a file with `\"w\"` and writing nothing wipes out its contents.",

    { heading: "More modes" },
    {
      table: [
        ["Mode", "What it does"],
        ["`\"r+\"`", "Read and write. The file must exist"],
        ["`\"w+\"`", "Write and read. Empties the file first"],
        ["`\"rt\"`", "Read as text. The same as `\"r\"`"],
        ["`\"rb\"`", "Read as binary: you get bytes, and give no `encoding`"],
      ],
    },

    { heading: "A file in memory" },
    "`io.StringIO` is a text object that behaves like a file but lives in memory. It is handy for practice and tests.",
    {
      code: `import io

fake_file = io.StringIO("tea,3\\ncoffee,5\\n")

for line in fake_file:
    drink, price = line.strip().split(",")
    print(drink, price)`,
      output: "tea 3\ncoffee 5",
    },

    { heading: "Modes and methods" },
    {
      table: [
        ["Code", "What it does"],
        ["`\"r\"`", "Read. The default. The file must exist"],
        ["`\"w\"`", "Write. Creates the file, or empties an old one"],
        ["`\"a\"`", "Append. Adds to the end"],
        ["`\"x\"`", "Create. Fails if the file already exists"],
        ["`file.read()`", "All the text as one string"],
        ["`file.readline()`", "The next line"],
        ["`file.readlines()`", "A list of lines"],
        ["`file.write(text)`", "Writes a string"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Opening with `\"w\"` when you meant `\"a\"`. The old content is deleted at once.",
        "Passing a number to `write()`. It takes text only, so use `str()` or an f-string.",
        "Reading a file twice in one block. After `read()` you are at the end, so the second call gives empty text.",
      ],
    },
    { note: "Always open files with `with`. Then they are closed properly, even if an error happens." },

    { heading: "Practice" },
    {
      list: [
        "Read `poems.txt` and find out whether it contains the word `twinkle`.",
        "A `game()` function returns a score. Keep the high score in `hiscore.txt`, which may be empty, and update it when it is beaten.",
        "Write the multiplication tables from 2 to 20 into separate files in one folder.",
        "Replace every `Donkey` in a file with `######`.",
        "Do the same for a whole list of words to hide.",
        "Search a log file for the word `python`.",
        "Print the line numbers where `python` appears.",
        "Make a copy of `this.txt`.",
        "Check whether two files have the same content.",
        "Wipe out the contents of a file.",
        "Rename a file to `renamed_by_python.txt`.",
      ],
    },
  ],
  code: `# These files live in the browser's memory only.
with open("scores.txt", "w", encoding="utf-8") as file:
    file.write("Abdullah 12\\n")
    file.write("Ben 9\\n")

with open("scores.txt", encoding="utf-8") as file:
    for line in file:
        name, score = line.split()
        print(f"{name} scored {score}")`,
  quiz: [
    ask("Which mode adds text to the end of a file?", ["`\"w\"`", "`\"a\"`", "`\"r\"`"], 1, "`a` stands for append."),
    ask("What is the benefit of `with open(...)`?", ["The file is closed for you", "The file opens faster", "The file cannot be changed"], 0, "The file is closed when the block ends."),
    ask("What happens to an existing file opened with `\"w\"`?", ["Nothing", "New text is added after the old", "It is emptied"], 2, "Write mode starts with an empty file."),
    ask("What is `io.StringIO`?", ["A tool for deleting files", "A way to print faster", "A file-like object in memory"], 2, "You can read and write it without touching the disk."),
  ],
};

export default lesson;
