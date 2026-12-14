import { ask } from "@/content/ask";

const lesson = {
  id: "packages-pip",
  title: "Packages and pip",
  minutes: 10,
  body: [
    { definition: "A package is code that other people wrote and shared, which you can install and use. `pip` is the tool that installs it." },
    "Python comes with a big standard library, such as `math`, `json` and `datetime`. For everything else, there are over half a million packages on PyPI, the Python Package Index. Want to talk to a website? Install `requests`. Want to read Excel files? Install `openpyxl`. You do not write these things yourself.",
    {
      sequence: {
        actors: ["You", "pip", "PyPI"],
        steps: [
          ["You", "pip", "pip install requests"],
          ["pip", "PyPI", "send me requests"],
          ["PyPI", "pip", "the package files", "reply"],
          ["pip", "You", "installed. import requests works", "reply"],
        ],
      },
      caption: "What happens when you run `pip install`",
    },

    { heading: "Syntax" },
    "These lines are typed in a terminal. Use them inside a virtual environment, as the earlier lesson showed.",
    { syntax: "pip install package\npip install package==2.1.0\npip install \"package>=2.0\"\npip install --upgrade package\npip uninstall package\npip list\npip show package" },
    {
      table: [
        ["Command", "What it does"],
        ["`pip install requests`", "Installs the newest version"],
        ["`pip install requests==2.32.3`", "Installs exactly that version"],
        ["`pip install \"requests>=2.30\"`", "Installs a version of 2.30 or newer"],
        ["`pip install --upgrade requests`", "Updates to the newest version"],
        ["`pip uninstall requests`", "Removes it"],
        ["`pip list`", "Shows everything installed"],
        ["`pip show requests`", "Shows the version and where it lives"],
      ],
    },

    { heading: "When to install a package" },
    {
      list: [
        "When the job is common and solved: web requests, data tables, images, web servers.",
        "When the standard library can do it, use the standard library. Fewer packages means fewer problems.",
        "Only install from names you trust. Check the spelling. Fake packages with almost the same name exist.",
      ],
    },

    { heading: "Using a package" },
    "After you install it, import it as you do any module. This example needs an internet connection and the `requests` package, so it does not run on this site.",
    {
      syntax: "import requests\n\nresponse = requests.get(\"https://api.github.com\")\nprint(response.status_code)\nprint(response.json()[\"current_user_url\"])",
    },
    "`requests.get` asks a web address for data. `status_code` 200 means success. `.json()` turns a JSON answer into a dictionary.",
    "You can check from Python whether something can be imported, without importing it.",
    {
      code: `import importlib.util

print(importlib.util.find_spec("json") is not None)
print(importlib.util.find_spec("not_a_real_package"))`,
      output: "True\nNone",
    },

    { heading: "Your own package" },
    "Your own code can be a package too. A folder with an `__init__.py` file is a package. The file can be empty. Its presence tells Python to treat the folder as one.",
    {
      tree: ["my_project", ["shop", "__init__.py", "cart.py", "prices.py"], ["tests", "test_cart.py"], "app.py", "requirements.txt"],
      caption: "A small project. `shop` is a package, `app.py` starts the program.",
    },
    "In `app.py` you import from your package with its folder name.",
    {
      syntax: "from shop.cart import add_item\nfrom shop import prices\n\nadd_item(\"pen\", prices.PEN)",
    },
    "Keep a `requirements.txt` list of the packages the project needs. Another person then runs `pip install -r requirements.txt`. Larger projects use a `pyproject.toml` file, which holds the name, the version and the list of needed packages.",
    {
      flow: [
        ["Your code", "app.py, shop/"],
        ["Needs", "requirements.txt"],
        ["pip install -r", "same setup on any computer"],
      ],
      caption: "Share the list, not the packages",
    },

    { heading: "Run it the right way" },
    "Put the start of the program under a `__main__` check. Then the file can be run directly, and also imported without starting everything.",
    {
      code: `def main():
    print("Program started")

if __name__ == "__main__":
    main()`,
      output: "Program started",
    },
    "When another file does `import app`, the `__name__` there is `\"app\"`, so `main()` does not run by itself.",

    { heading: "Words and tools" },
    {
      table: [
        ["Term", "Meaning"],
        ["Module", "One `.py` file you can import"],
        ["Package", "A folder of modules with an `__init__.py` file. Also used for installed libraries"],
        ["PyPI", "The online shop of Python packages, at pypi.org"],
        ["Dependency", "A package your project needs"],
        ["`pip`", "The installer. Run it as `python -m pip` to be sure it matches your Python"],
        ["`pyproject.toml`", "A file that describes a project and its dependencies"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Installing outside a virtual environment. Packages then mix between projects.",
        "Naming your file like a package, such as `requests.py`. Python imports your file instead.",
        "Typing the name of a package differently from its import name. For example `pip install pillow`, but `import PIL`.",
        "Forgetting `__init__.py` in your package folder (it is often optional in new Python, but it is the clear way).",
        "Putting passwords or API keys in the code you share.",
      ],
    },
    { note: "Before you install a package, look at its page on PyPI: when it was last updated and how many people use it." },

    { heading: "Practice" },
    {
      list: [
        "Make a virtual environment, install `requests` and print the status of a web page.",
        "Make a folder `tools` with `__init__.py` and `maths.py`, and import a function from it.",
        "Run `pip list`, then `pip show` on one package. Where is it installed?",
      ],
    },
  ],
  code: `import importlib.util

wanted = ["json", "math", "requests", "flask", "not_a_real_package"]

for name in wanted:
    found = importlib.util.find_spec(name) is not None
    print(f"{name:20} {'can be imported' if found else 'not installed'}")`,
  quiz: [
    ask("What does `pip install requests` do?", ["Downloads and installs the package from PyPI", "Writes a file called requests", "Runs the requests program"], 0, "`pip` fetches packages from PyPI."),
    ask("What makes a folder a Python package?", ["An `__init__.py` file in it", "A `.exe` file", "A capital letter in its name"], 0, "The file can be empty."),
    ask("Why put `main()` under `if __name__ == \"__main__\":`?", ["So importing the file does not start the program", "To make it faster", "Because Python demands it"], 0, "It runs only when the file is started directly."),
    ask("How do you install exactly the version 2.32.3 of a package?", ["`pip install requests==2.32.3`", "`pip install requests-2.32.3`", "`pip get requests 2.32.3`"], 0, "`==` fixes the version."),
  ],
};

export default lesson;
