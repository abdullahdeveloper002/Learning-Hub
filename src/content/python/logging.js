import { ask } from "@/content/ask";

const lesson = {
  id: "logging",
  title: "Logging",
  minutes: 9,
  body: [
    { definition: "Logging means writing messages about what your program is doing, each with a level that says how important it is." },
    "Many beginners use `print` to see what a program does. That works at first, but you must delete the prints later, and you cannot switch them off or send them to a file. The `logging` module fixes this. You write the messages once and decide later which ones to see and where they go.",
    {
      compare: [
        { title: "print", tone: "plain", lines: ["Every message looks the same.", "Cannot be switched off without editing code.", "Only goes to the screen."] },
        { title: "logging", tone: "good", lines: ["Each message has a level.", "Show only important ones with one setting.", "Can go to the screen, a file, or both. Can add the time."] },
      ],
      caption: "Why a real program logs instead of printing",
    },

    { heading: "Levels" },
    "There are five levels. A message is shown only if its level is at least the level you chose.",
    {
      cells: ["DEBUG", "INFO", "WARNING", "ERROR", "CRITICAL"],
      under: ["10", "20", "30", "40", "50"],
      mark: [2, 3, 4],
      labels: { 2: "default" },
      caption: "The default level is WARNING, so the three marked levels are shown and DEBUG and INFO are hidden.",
    },
    {
      table: [
        ["Level", "Use it for"],
        ["`DEBUG`", "Details for finding a bug"],
        ["`INFO`", "Normal events: started, saved, finished"],
        ["`WARNING`", "Something unexpected, but the program goes on"],
        ["`ERROR`", "Something failed"],
        ["`CRITICAL`", "The program may not be able to go on"],
      ],
    },

    "Watch which messages come through for different levels.",
    {
      steps: {
        indexes: false,
        frames: [
          { cells: ["DEBUG", "INFO", "WARNING", "ERROR", "CRITICAL"], note: "Five levels, from the least to the most important. A message appears only if its level is at or above the logger's level." },
          { cells: ["DEBUG", "INFO", "WARNING", "ERROR", "CRITICAL"], labels: { level: 2 }, mark: ["WARNING", "ERROR", "CRITICAL"], note: "The default level is `WARNING`. Only `warning`, `error` and `critical` messages appear." },
          { cells: ["DEBUG", "INFO", "WARNING", "ERROR", "CRITICAL"], labels: { level: 1 }, mark: ["INFO", "WARNING", "ERROR", "CRITICAL"], note: "`level=logging.INFO` lets `info` messages through as well." },
          { cells: ["DEBUG", "INFO", "WARNING", "ERROR", "CRITICAL"], labels: { level: 0 }, mark: ["DEBUG", "INFO", "WARNING", "ERROR", "CRITICAL"], note: "`level=logging.DEBUG` shows everything." },
          { cells: ["DEBUG", "INFO", "WARNING", "ERROR", "CRITICAL"], labels: { level: 3 }, mark: ["ERROR", "CRITICAL"], note: "`level=logging.ERROR` hides everything except errors and critical problems." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "import logging\n\nlogging.basicConfig(level=logging.INFO, format=\"%(levelname)s: %(message)s\")\n\nlogging.debug(\"details\")\nlogging.info(\"normal event\")\nlogging.warning(\"be careful\")\nlogging.error(\"it failed\")\n\nlogger = logging.getLogger(__name__)\nlogger.info(\"from my module\")" },
    {
      table: [
        ["Part", "What it means"],
        ["`basicConfig(...)`", "Sets up logging once, at the start of the program"],
        ["`level=`", "The lowest level that is shown"],
        ["`format=`", "How each line looks"],
        ["`filename=`", "Write to a file instead of the screen"],
        ["`force=True`", "Replace any earlier set-up. Useful when you run the code again"],
        ["`getLogger(__name__)`", "A logger named after the module, for bigger programs"],
      ],
    },

    { heading: "Examples" },
    "Here the level is `INFO`. `debug` is hidden and the rest are shown.",
    {
      code: `import logging
import sys

logging.basicConfig(
    level=logging.INFO,
    format="%(levelname)s: %(message)s",
    stream=sys.stdout,
    force=True,
)

logging.debug("hidden: below INFO")
logging.info("Starting")
logging.warning("Disk almost full")
logging.error("Could not save")`,
      output: "INFO: Starting\nWARNING: Disk almost full\nERROR: Could not save",
    },
    "`stream=sys.stdout` shows messages on the screen like `print`. Without it they go to the error stream, which looks the same in a terminal.",
    "Each message travels from your code through a logger, a handler and a formatter to its destination.",
    {
      flow: [
        ["Your code", "logging.info(...)"],
        ["Logger", "checks the level"],
        ["Handler", "screen or file"],
        ["Formatter", "adds time and level"],
      ],
      caption: "The path of one log message",
    },
    "Add the time to every line with `%(asctime)s`. Other useful names are `%(name)s` for the logger and `%(lineno)d` for the line number.",
    {
      code: `import logging
import sys

logging.basicConfig(
    level=logging.DEBUG,
    format="%(levelname)-8s %(name)s: %(message)s",
    stream=sys.stdout,
    force=True,
)

logger = logging.getLogger("shop")
logger.debug("Cart has 3 items")
logger.info("Order placed")`,
      output: "DEBUG    shop: Cart has 3 items\nINFO     shop: Order placed",
    },
    "To keep messages for later, write them to a file. Add `filename=\"app.log\"` to `basicConfig`. This works in a normal Python program, not on this site.",
    "`logging.exception` is for the `except` part of a `try`. It logs the message and the full error with its traceback.",
    {
      code: `import logging
import sys

logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s", stream=sys.stdout, force=True)

def divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        logging.error("Cannot divide %s by zero", a)
        return None

print(divide(10, 0))`,
      output: "ERROR: Cannot divide 10 by zero\nNone",
    },
    "Notice `%s` and the extra argument. This is the usual way to put values into a log message. Python builds the text only if the message is going to be shown.",

    { heading: "Words and tools" },
    {
      table: [
        ["Term", "Meaning"],
        ["Logger", "The object you call, such as `logging.getLogger(\"shop\")`"],
        ["Handler", "Decides where messages go: screen, file, network"],
        ["Formatter", "Decides how a message looks"],
        ["Level", "How important a message is"],
        ["Traceback", "The list of lines that led to an error"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Expecting `info` messages with the default level. Set `level=logging.INFO`.",
        "Calling `basicConfig` after logging has started. It then does nothing, unless you add `force=True`.",
        "Putting passwords or personal data in log messages.",
        "Building the text with an f-string when `%s` would do. It is slower when the message is hidden.",
      ],
    },
    { note: "Use `print` for what the user should see. Use `logging` for what you, the developer, want to know." },

    { heading: "Practice" },
    {
      list: [
        "Replace the `print` calls of an old program with `logging.info` and `logging.error`.",
        "Switch the level from `INFO` to `DEBUG` and see more lines appear.",
        "Write the log to `app.log` and open the file.",
      ],
    },
  ],
  code: `import logging
import sys

logging.basicConfig(
    level=logging.INFO,
    format="%(levelname)s: %(message)s",
    stream=sys.stdout,
    force=True,
)

def withdraw(balance, amount):
    logging.info("Withdrawing %s from %s", amount, balance)
    if amount > balance:
        logging.error("Not enough money")
        return balance
    if balance - amount < 10:
        logging.warning("Balance is low")
    return balance - amount

print(withdraw(100, 30))
print(withdraw(100, 95))
print(withdraw(50, 80))`,
  quiz: [
    ask("Which levels are shown with the default level?", ["WARNING, ERROR and CRITICAL", "All five", "Only DEBUG"], 0, "The default is WARNING, so INFO and DEBUG are hidden."),
    ask("What is `logging.basicConfig(level=logging.DEBUG)` for?", ["Showing every message from DEBUG up", "Deleting the log", "Adding a new level"], 0, "DEBUG is the lowest level, so nothing is hidden."),
    ask("Why use `logging` instead of `print` in a big program?", ["Levels, files and times, and it can be switched off", "It is shorter to type", "It is the only way to show text"], 0, "You can change what is shown without editing every line."),
    ask("Which level fits 'the file could not be saved'?", ["`DEBUG`", "`INFO`", "`ERROR`"], 2, "Something failed, so use `ERROR`."),
  ],
};

export default lesson;
