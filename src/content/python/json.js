import { ask } from "@/content/ask";

const lesson = {
  id: "json",
  title: "JSON",
  minutes: 7,
  body: [
    { definition: "JSON is a text format for data. Programs use it to save data and to send it to each other." },
    "JSON looks a lot like Python dictionaries and lists, but it is only text. The `json` module turns Python data into JSON and back.",

    {
      flow: [
        ["Python data", "dict, list, str, int, None ..."],
        ["JSON text", "a string you can save or send"],
        ["Python data", "a fresh copy, built from the text"],
      ],
      via: ["json.dumps()", "json.loads()"],
      caption: "`dumps` turns Python data into text. `loads` turns the text back into Python data.",
    },

    "Watch Python data become JSON text and come back.",
    {
      steps: {
        lanes: ["Python", "JSON text"],
        frames: [
          { lanes: [["True", "None", "'Mia'"], []], note: "A Python dictionary with the values `True`, `None` and `'Mia'`." },
          { lanes: [["True", "None", "'Mia'"], ["true", "null", "\"Mia\""]], mark: ["true", "null", "\"Mia\""], note: "`json.dumps(data)` makes JSON text. `True` becomes `true`, `None` becomes `null`, and text uses double quotes." },
          { lanes: [[], ["true", "null", "\"Mia\""]], note: "Imagine only the text is left, for example read from a file." },
          { lanes: [["True", "None", "'Mia'"], ["true", "null", "\"Mia\""]], mark: ["True", "None", "'Mia'"], note: "`json.loads(text)` goes the other way and gives back `True`, `None` and `'Mia'`." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "import json\n\ntext = json.dumps(data, indent=2)\ndata = json.loads(text)" },
    {
      table: [
        ["Part", "What it means"],
        ["`json.dumps(data)`", "Python data to a JSON string"],
        ["`json.loads(text)`", "A JSON string to Python data"],
        ["`indent=2`", "Optional. Puts the JSON on several lines"],
        ["`s` at the end", "Means string. `dump` and `load` work with files"],
      ],
    },

    { heading: "When to use JSON" },
    {
      list: [
        "To save settings or results in a file.",
        "To read data that a website sends.",
        "To pass data between programs written in different languages.",
      ],
    },

    { heading: "Examples" },
    "`dumps` writes Python data as text. Notice `true` and `null`.",
    {
      code: `import json

user = {"name": "Muhammad Abdullah", "active": True, "nickname": None}
print(json.dumps(user))`,
      output: "{\"name\": \"Muhammad Abdullah\", \"active\": true, \"nickname\": null}",
    },
    "`loads` reads text and gives back normal Python objects.",
    {
      code: `import json

text = '{"city": "Quito", "visits": [3, 5, 2]}'
data = json.loads(text)
print(data["city"])
print(sum(data["visits"]))`,
      output: "Quito\n10",
    },
    "`indent` makes the result easy to read.",
    {
      code: `import json

print(json.dumps({"id": 7, "tags": ["a", "b"]}, indent=2))`,
      output: "{\n  \"id\": 7,\n  \"tags\": [\n    \"a\",\n    \"b\"\n  ]\n}",
    },
    "Bad JSON raises an error that you can catch.",
    {
      code: `import json

try:
    json.loads("{'name': 'Abdullah'}")
except json.JSONDecodeError:
    print("This is not valid JSON.")`,
      output: "This is not valid JSON.",
    },

    { heading: "How the types match" },
    {
      table: [
        ["Python", "JSON"],
        ["`dict`", "Object `{ }`"],
        ["`list` or `tuple`", "Array `[ ]`"],
        ["`str`", "String in double quotes"],
        ["`int` or `float`", "Number"],
        ["`True` and `False`", "`true` and `false`"],
        ["`None`", "`null`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using single quotes inside JSON. JSON needs double quotes.",
        "Leaving a comma after the last item. JSON does not allow it.",
        "Turning a `set` or a `date` into JSON. This gives a `TypeError`. Change it to a list or a string first.",
        "Expecting number keys to stay numbers. After a round trip, keys are strings.",
      ],
    },
    { note: "Do not name your own file `json.py`, or `import json` will load your file instead of the module." },
  ],
  code: `import json

shopping = {"items": ["rice", "oil"], "paid": False, "total": 14.5}

text = json.dumps(shopping, indent=2)
print(text)

back = json.loads(text)
print(back["items"][0])
print(back["paid"])`,
  quiz: [
    ask("Which function turns a dictionary into a JSON string?", ["`json.loads()`", "`json.parse()`", "`json.dumps()`"], 2, "Dump out to a string."),
    ask("How is `None` written in JSON?", ["`null`", "`None`", "`nil`"], 0, "JSON uses `null`."),
    ask("What does `json.loads(\"[1, 2]\")` give?", ["The string `\"[1, 2]\"`", "A Python list", "A tuple"], 1, "A JSON array becomes a list."),
    ask("Which is valid JSON?", ["`{'a': 1}`", "`{\"a\": 1}`", "`{a: 1}`"], 1, "Keys must be strings in double quotes."),
  ],
};

export default lesson;
