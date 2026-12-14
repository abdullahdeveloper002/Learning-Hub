import { ask } from "@/content/ask";

const lesson = {
  id: "virtual-environments",
  title: "Virtual environments",
  minutes: 8,
  body: [
    { definition: "A virtual environment is a private copy of Python for one project, with its own installed packages." },
    "Two projects may need different versions of the same package. With one environment for each project, they do not disturb each other.",

    "Watch an environment keep a project's packages apart from your system Python.",
    {
      steps: {
        lanes: ["System Python", "Project .venv"],
        frames: [
          { lanes: [["python"], []], note: "Your computer has one system Python. Packages installed there are shared by every project." },
          { lanes: [["python"], ["my python"]], mark: ["my python"], note: "`python -m venv .venv` makes a private copy of Python inside the project folder." },
          { lanes: [["python"], ["my python", "requests"]], mark: ["requests"], note: "With the environment active, `pip install requests` installs into `.venv` only." },
          { lanes: [["python"], ["my python", "requests"]], mark: ["python"], note: "The system Python stays clean. Another project can use another version of `requests`." },
        ],
      },
    },

    { heading: "Syntax" },
    "These lines are typed in a terminal, not in Python.",
    { syntax: "python -m venv myenv\nmyenv\\Scripts\\activate          (Windows)\nsource myenv/bin/activate       (macOS, Linux)\npip install flask\npip freeze > requirements.txt\npip install -r requirements.txt\ndeactivate" },
    {
      table: [
        ["Command", "What it does"],
        ["`python -m venv myenv`", "Creates an environment in a folder called `myenv`"],
        ["`activate`", "Switches this terminal to that environment"],
        ["`pip install flask`", "Installs a package inside it"],
        ["`pip freeze`", "Lists the installed packages with their versions"],
        ["`> requirements.txt`", "Saves that list in a file"],
        ["`pip install -r requirements.txt`", "Installs everything in the file"],
        ["`deactivate`", "Leaves the environment"],
      ],
    },
    "`venv` comes with Python. There is also an older extra tool with the same job: `pip install virtualenv`, then `virtualenv myenv`.",

    { heading: "When to use one" },
    {
      list: [
        "For every project that installs packages.",
        "When you share a project and others need the same versions.",
        "When you want to remove a project's packages by deleting one folder.",
      ],
    },

    { heading: "Share the same packages" },
    { flow: ["Make a venv", "Install packages", "pip freeze", "Share the file", "pip install -r"], caption: "How another person gets the same setup" },
    "A `requirements.txt` file is plain text with one package on each line. This program reads such a list. The version numbers are only examples.",
    {
      code: `requirements = """flask==3.1.0
requests==2.32.3"""

for line in requirements.splitlines():
    name, version = line.split("==")
    print(f"{name} (version {version})")`,
      output: "flask (version 3.1.0)\nrequests (version 2.32.3)",
    },

    { heading: "A small web server with Flask" },
    "Flask is an external package for building websites. Install it in a virtual environment, save this as `app.py` and run `python app.py`. Then open `http://127.0.0.1:5000` in your browser. It does not run on this site.",
    { syntax: "from flask import Flask\n\napp = Flask(__name__)\n\n@app.route(\"/\")\ndef home():\n    return \"Hello from Muhammad Abdullah's server!\"\n\nif __name__ == \"__main__\":\n    app.run()" },

    { heading: "Common mistakes" },
    {
      list: [
        "Installing packages before activating. They go into the main Python instead.",
        "Copying the environment folder to another computer. Share `requirements.txt` instead.",
        "Naming your file `flask.py`. Python then imports your file, not Flask.",
      ],
    },
    { note: "Do not put the environment folder in Git. Add it to `.gitignore`." },

    { heading: "Practice" },
    {
      list: [
        "Make two environments and install a few packages in the first. How do you give the second one the same packages?",
        "Run `pip freeze` for your main Python, save the list and build a new environment from it.",
        "Read about Flask and make a web server with two pages.",
      ],
    },
  ],
  code: `# Read a requirements list, the kind pip freeze writes.
text = """flask==3.1.0
requests==2.32.3
numpy==2.1.0"""

packages = dict(line.split("==") for line in text.splitlines())

print("Packages:", len(packages))
for name, version in packages.items():
    print(name, version)`,
  quiz: [
    ask("What is a virtual environment for?", ["Making code run faster", "Keeping each project's packages separate", "Writing comments"], 1, "Each project gets its own packages."),
    ask("What does `pip freeze` show?", ["The installed packages and versions", "A list of Python files", "The running programs"], 0, "It is often saved to `requirements.txt`."),
    ask("Which command installs from a requirements file?", ["`pip freeze -r`", "`pip run requirements.txt`", "`pip install -r requirements.txt`"], 2, "`-r` means read the list from a file."),
    ask("What must you do after creating an environment, before installing into it?", ["Restart the computer", "Activate it", "Delete it"], 1, "Until it is activated, `pip` uses the main Python."),
  ],
};

export default lesson;
