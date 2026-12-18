import { ask } from "@/content/ask";

const lesson = {
  id: "interview-questions",
  title: "Python interview questions",
  minutes: 10,
  body: [
    "These are questions that junior Python developers are often asked. Cover the answer, say your own answer out loud, then compare. If you could not explain a topic in two sentences, open its lesson again.",

    { heading: "Basics" },
    {
      qa: [
        ["What kind of language is Python?", "A high-level, interpreted language. Interpreted means a program called the interpreter reads your code and runs it, with no separate build step. Types are checked while the program runs."],
        ["How does Python mark a block of code?", "With indentation. The lines under an `if`, a loop or a `def` are moved in by the same number of spaces, usually four."],
        ["What do mutable and immutable mean?", "A mutable value can be changed after it is made: lists, dictionaries and sets. An immutable value cannot: numbers, strings and tuples."],
        ["What is the difference between `==` and `is`?", "`==` asks if two values are equal. `is` asks if two names refer to the very same object. Use `is` for `None`, as in `x is None`."],
        ["What is `None`?", "A special value that means there is no value. A function with no `return` gives back `None`."],
      ],
    },

    { heading: "Collections" },
    {
      qa: [
        ["What is the difference between a list and a tuple?", "Both hold values in order. A list can be changed, a tuple cannot. Because a tuple cannot change, it can be a dictionary key, and it suits fixed data such as a point `(x, y)`."],
        ["When do you use a dictionary instead of a list?", "When you find values by a name and not by a position, such as a price by product name. Finding a key stays fast even with many items."],
        ["What is a set good for?", "A set holds each value only once and checks `x in my_set` very fast. Use it to remove repeats or to compare two groups."],
        ["What is a list comprehension?", "A short way to build a list from other items: `[n * n for n in numbers if n > 0]`. It does the work of a `for` loop with `append` in one line."],
        ["Why is `b = a` not a copy of a list?", "It gives the same list a second name, so a change through one name shows through the other. Use `a.copy()` or `a[:]` to get a separate list."],
      ],
    },
    {
      code: `a = [1, 2, 3]
b = a
c = a.copy()
a.append(4)
print(b)
print(c)`,
      output: "[1, 2, 3, 4]\n[1, 2, 3]",
    },

    { heading: "Functions" },
    {
      qa: [
        ["What are `*args` and `**kwargs`?", "`*args` collects extra positional arguments into a tuple. `**kwargs` collects extra named arguments into a dictionary. They let a function accept any number of arguments."],
        ["What is a lambda?", "A small function with no name, written in one line: `lambda x: x * 2`. It is often used as the `key` when sorting."],
        ["What is a decorator?", "A function that takes another function and gives back a changed version of it. You attach it with `@name` on the line above the `def`. It adds the same extra step, such as timing or logging, to many functions."],
        ["What is a generator?", "A function that uses `yield` to give values one at a time. Each value is made only when it is asked for, so a generator can go through a lot of data without holding it all in memory."],
        ["Why should a default argument not be a list?", "The default value is made once, when the function is defined, and every call shares it. Items from one call are still there in the next. Use `None` as the default and make the list inside the function."],
      ],
    },
    {
      code: `def add_item(item, items=[]):
    items.append(item)
    return items

print(add_item("pen"))
print(add_item("book"))

def add_safely(item, items=None):
    if items is None:
        items = []
    items.append(item)
    return items

print(add_safely("pen"))
print(add_safely("book"))`,
      output: "['pen']\n['pen', 'book']\n['pen']\n['book']",
    },

    { heading: "Classes and objects" },
    {
      qa: [
        ["What is the difference between a class and an object?", "A class is the plan. An object is one thing made from that plan. `Student` is a class, and `Student(\"Sara Khan\")` makes an object."],
        ["What are `__init__` and `self`?", "`__init__` is the method that runs when a new object is made. It sets the first values. `self` is the object the method is working on, so `self.name = name` stores the name on that object."],
        ["What is inheritance?", "A child class receives the methods and attributes of a parent class: `class Monitor(Student):`. The child can add new methods or replace old ones. `super()` calls the parent's version."],
        ["What is the difference between a class attribute and an instance attribute?", "A class attribute is written in the class body and is shared by all objects. An instance attribute is set with `self.name = ...` and belongs to one object only."],
        ["What is the difference between `@staticmethod` and `@classmethod`?", "A class method receives the class as its first argument, `cls`, and is often used to make objects in another way. A static method receives neither `self` nor `cls`. It is a plain helper function kept inside the class."],
      ],
    },

    { heading: "Errors, files and modules" },
    {
      qa: [
        ["How do you handle an error in Python?", "Put the risky code under `try` and the answer to the error under `except ErrorType`. `else` runs when there was no error. `finally` runs every time, so it is the place to clean up."],
        ["Why open a file with `with`?", "`with open(...) as file:` closes the file for you at the end of the block, even when an error happens inside it."],
        ["What does `if __name__ == \"__main__\":` do?", "The code under it runs only when you start that file directly. It does not run when another file imports it. This lets one file be both a program and a module."],
        ["What is a virtual environment?", "A private copy of Python for one project, with its own installed packages. Two projects can then use different versions of the same package. You make one with `python -m venv myenv` and install into it with `pip`."],
      ],
    },

    { heading: "Practical" },
    {
      qa: [
        ["How do you reverse a string? How do you check for a palindrome?", "`text[::-1]` is the string backwards. A palindrome reads the same both ways, so check `text == text[::-1]`."],
        ["How do you remove repeats from a list?", "`list(set(items))` removes them but may change the order. `list(dict.fromkeys(items))` removes them and keeps the first of each in place."],
        ["How do you count how often each word appears?", "Loop over the words and keep the counts in a dictionary: `counts[word] = counts.get(word, 0) + 1`. `collections.Counter(words)` does the same in one line."],
        ["How do you swap two variables?", "`a, b = b, a`. Python builds the pair on the right first, then unpacks it into the names on the left."],
      ],
    },
    {
      code: `text = "level"
print(text[::-1])
print(text == text[::-1])

numbers = [3, 1, 3, 2, 1]
print(list(dict.fromkeys(numbers)))

counts = {}
for word in "to be or not to be".split():
    counts[word] = counts.get(word, 0) + 1
print(counts)

a, b = 5, 9
a, b = b, a
print(a, b)`,
      output: "level\nTrue\n[3, 1, 2]\n{'to': 2, 'be': 2, 'or': 1, 'not': 1}\n9 5",
    },

    { heading: "Tips for the interview" },
    {
      list: [
        "Say what you are thinking while you write code. The interviewer wants to hear how you reason.",
        "Ask about the input first. Can it be empty? Can it have repeats?",
        "Start with a plain solution that works. Improve it after that.",
        "If you do not know an answer, say so, and say how you would find out.",
        "Test your code with one small example before you say it is finished.",
      ],
    },
  ],
  code: `# FizzBuzz: a task many interviewers start with.
# Print the numbers 1 to 15. For multiples of 3 print Fizz,
# for multiples of 5 print Buzz, for both print FizzBuzz.
# Try: change 16 to 31, or add "Jazz" for multiples of 7.
for number in range(1, 16):
    word = ""
    if number % 3 == 0:
        word += "Fizz"
    if number % 5 == 0:
        word += "Buzz"
    print(word or number)`,
  quiz: [
    ask("Which of these is immutable?", ["A list", "A tuple", "A dictionary"], 1, "A tuple cannot be changed after it is made."),
    ask("What does `*args` collect?", ["Extra positional arguments, in a tuple", "Named arguments, in a dictionary", "Every global variable"], 0, "`**kwargs` is the one that collects named arguments."),
    ask("Why open a file with `with`?", ["It makes reading faster", "It reads the file twice", "The file is closed for you, even after an error"], 2, "The clean-up always runs at the end of the block."),
  ],
};

export default lesson;
