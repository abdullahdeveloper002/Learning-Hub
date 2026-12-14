import { ask } from "@/content/ask";

const lesson = {
  id: "testing",
  title: "Testing your code",
  minutes: 11,
  body: [
    { definition: "A test is a small piece of code that checks that another piece of code gives the right answer." },
    "Without tests you check your program by hand, again and again, and you still miss things. With tests you press one button and know within seconds whether everything still works. This matters most when you change old code, because a change in one place can break another place.",
    {
      compare: [
        { title: "Checking by hand", tone: "bad", lines: ["Run the program, type values, look.", "You forget some cases.", "Every change means doing it all again."] },
        { title: "Automatic tests", tone: "good", lines: ["Cases are written once.", "One command runs them all.", "A broken change shows at once."] },
      ],
      caption: "Why programmers write tests",
    },

    "Watch a test runner run three tests.",
    {
      steps: {
        indexes: false,
        frames: [
          { cells: ["test_add", "test_sub", "test_div"], note: "A test runner runs each test and reports whether it passed or failed." },
          { cells: ["test_add", "test_sub", "test_div"], mark: ["test_add"], note: "`test_add` checks that `add(2, 3)` equals 5. It does, so the test passes." },
          { cells: ["test_add", "test_sub", "test_div"], done: ["test_add"], mark: ["test_sub"], note: "`test_sub` checks that `5 - 2` equals 3. It does, so the test passes." },
          { cells: ["test_add", "test_sub", "test_div"], done: ["test_add", "test_sub"], mark: ["test_div"], note: "`test_div` checks that `10 / 4` equals 2. But `10 / 4` is 2.5, so the test fails." },
          { cells: ["test_add", "test_sub", "test_div"], done: ["test_add", "test_sub"], note: "The run ends with `FAILED (failures=1)`. Two passed and one failed, so you know where to look." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "assert condition, \"message\"\n\nimport unittest\n\nclass TestName(unittest.TestCase):\n    def test_something(self):\n        self.assertEqual(function(1), 2)\n\nif __name__ == \"__main__\":\n    unittest.main()" },
    {
      table: [
        ["Part", "What it means"],
        ["`assert condition`", "Stops with `AssertionError` if the condition is `False`"],
        ["`unittest.TestCase`", "A class whose `test_...` methods are run as tests"],
        ["`test_` at the start", "Only methods with this start are run"],
        ["`self.assertEqual(a, b)`", "Fails if `a` and `b` are not equal"],
        ["`unittest.main()`", "Finds and runs the tests in the file"],
      ],
    },

    { heading: "When to write tests" },
    {
      list: [
        "For functions with clear input and output, such as maths, text and prices.",
        "Before you change or tidy old code.",
        "When you find a bug. Write a test that fails, then fix it.",
      ],
    },

    { heading: "Start with assert" },
    "`assert` is the simplest test. If the condition is true, nothing happens. If it is false, Python raises an error with your message.",
    {
      code: `def add(a, b):
    return a + b

assert add(2, 3) == 5
print("First check passed")

try:
    assert add(2, 2) == 5, "2 + 2 should be 4"
except AssertionError as error:
    print("Test failed:", error)`,
      output: "First check passed\nTest failed: 2 + 2 should be 4",
    },

    { heading: "unittest" },
    "`unittest` comes with Python. Put each check in a method whose name starts with `test_`. Give each test a name that says what it proves.",
    {
      code: `import unittest

def is_even(number):
    return number % 2 == 0

def divide(a, b):
    return a / b

class TestMaths(unittest.TestCase):
    def test_even_number(self):
        self.assertTrue(is_even(4))

    def test_odd_number(self):
        self.assertFalse(is_even(7))

    def test_zero_is_even(self):
        self.assertTrue(is_even(0))

    def test_divide(self):
        self.assertEqual(divide(10, 4), 2.5)

    def test_divide_by_zero(self):
        with self.assertRaises(ZeroDivisionError):
            divide(1, 0)`,
    },
    "In a file, end with `if __name__ == \"__main__\": unittest.main()` and run `python test_maths.py`. Here is the same suite run from code, so we can see the result.",
    {
      code: `import io

suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestMaths)
result = unittest.TextTestRunner(stream=io.StringIO()).run(suite)

print("Tests run:", result.testsRun)
print("Failures:", len(result.failures))
print("All passed:", result.wasSuccessful())`,
      output: "Tests run: 5\nFailures: 0\nAll passed: True",
    },
    "When a test fails, the report shows the line, the expected value and the real value. That tells you where to look.",
    {
      table: [
        ["Method", "Passes when"],
        ["`assertEqual(a, b)`", "`a == b`"],
        ["`assertNotEqual(a, b)`", "`a != b`"],
        ["`assertTrue(x)`", "`x` is true"],
        ["`assertFalse(x)`", "`x` is false"],
        ["`assertIn(a, b)`", "`a` is inside `b`"],
        ["`assertRaises(Error)`", "The code inside `with` raises that error"],
        ["`assertAlmostEqual(a, b)`", "Decimal numbers are almost the same"],
      ],
    },

    { heading: "Test first" },
    "Many programmers write the test before the code. It is called test-driven development, in three steps, and you repeat them.",
    {
      flow: [
        ["Red", "write a test that fails"],
        ["Green", "write just enough code to pass"],
        ["Refactor", "tidy up, tests still pass"],
      ],
      caption: "The test-first cycle",
    },
    "Seeing the test fail first proves that the test can fail. A test that can never fail tells you nothing.",

    { heading: "pytest" },
    "`pytest` is a popular tool you install with `pip`. It needs less typing. Tests are plain functions with plain `assert`, and the failure report is easier to read. It also finds `unittest` tests, so you can change over slowly.",
    { syntax: "pip install pytest\n\n# test_maths.py\ndef test_even_number():\n    assert is_even(4)\n\n# in the terminal\npytest" },

    { heading: "Words and tools" },
    {
      table: [
        ["Term", "Meaning"],
        ["Unit test", "A test of one small piece, such as one function"],
        ["Test case", "One check with one input and one expected answer"],
        ["Test suite", "A group of tests run together"],
        ["Edge case", "An unusual input, such as zero, empty text or a negative number"],
        ["Regression", "A bug that comes back after it was fixed. A test stops it"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Naming a method `check_even` instead of `test_even`. It is never run.",
        "Testing only the easy case. Try zero, empty values and wrong input too.",
        "Many checks in one test. When it fails you do not know which one.",
        "Tests that depend on each other or on the order. Each test must stand alone.",
      ],
    },
    { note: "Do not use `assert` to check user input. Python can run with asserts switched off. Use `if` and `raise` for that." },

    { heading: "Practice" },
    {
      list: [
        "Write three tests for a function `square(n)`, including a negative number.",
        "Write the test first for `is_palindrome(text)`, watch it fail, then write the function.",
        "Add a test that uses `assertRaises` for a function that rejects an empty name.",
      ],
    },
  ],
  code: `import io
import unittest

def is_palindrome(text):
    cleaned = text.lower().replace(" ", "")
    return cleaned == cleaned[::-1]

class TestPalindrome(unittest.TestCase):
    def test_word(self):
        self.assertTrue(is_palindrome("level"))

    def test_sentence(self):
        self.assertTrue(is_palindrome("A man a plan a canal Panama"))

    def test_not_palindrome(self):
        self.assertFalse(is_palindrome("python"))

suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestPalindrome)
result = unittest.TextTestRunner(stream=io.StringIO()).run(suite)
print("Tests run:", result.testsRun)
print("All passed:", result.wasSuccessful())`,
  quiz: [
    ask("What does `assert x == 5` do when `x` is 4?", ["Raises an `AssertionError`", "Prints `False`", "Changes `x` to 5"], 0, "A false `assert` stops the program with an error."),
    ask("Which method name will `unittest` run?", ["`check_even`", "`test_even`", "`even_test_`"], 1, "Only names that start with `test` are run."),
    ask("What is the 'Red' step of the test-first cycle?", ["Write a test that fails", "Delete the code", "Fix all bugs"], 0, "You first prove that the test can fail."),
    ask("How do you test that a function raises an error?", ["`assertRaises`", "`assertEqual`", "`assertIn`"], 0, "Put the call inside `with self.assertRaises(Error):`."),
  ],
};

export default lesson;
