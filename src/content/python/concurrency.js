import { ask } from "@/content/ask";

const lesson = {
  id: "concurrency",
  title: "Threads, processes and asyncio",
  minutes: 12,
  body: [
    { definition: "Concurrency means making progress on more than one job at the same time, so a program does not sit and wait." },
    "Think of a cook. A slow cook starts the rice, stands and watches it, then starts the soup. A good cook starts the rice, and while it cooks, makes the soup. Waiting for a website, a file or a database is like waiting for the rice. A program can use that time for other work.",
    {
      bars: [["One after another", 0.6], ["At the same time", 0.2]],
      unit: "seconds",
      caption: "Three jobs that each wait 0.2 seconds",
    },

    { heading: "Two kinds of slow" },
    {
      table: [
        ["Kind", "Example", "What helps"],
        ["Waiting (I/O bound)", "Downloading a page, reading a file, asking a database", "Threads or `asyncio`"],
        ["Calculating (CPU bound)", "Resizing many images, big maths", "Processes"],
      ],
    },
    "First find out which kind of slow you have. The right tool depends on it.",

    { heading: "The three tools" },
    {
      compare: [
        {
          title: "Threads",
          lines: ["Many workers in one program.", "They share memory.", "Good for waiting jobs.", "`threading`, `ThreadPoolExecutor`"],
        },
        {
          title: "Processes",
          lines: ["Many separate programs.", "Each has its own memory.", "Good for heavy calculating.", "`multiprocessing`, `ProcessPoolExecutor`"],
        },
        {
          title: "asyncio",
          lines: ["One thread, jobs take turns.", "A job gives way at each `await`.", "Good for very many waiting jobs.", "`async def`, `await`"],
        },
      ],
      caption: "Pick by the kind of work",
    },
    "Python has a rule called the GIL. In a normal Python program only one thread runs Python code at any moment. Threads still help with waiting, because a waiting thread lets the others run. For heavy calculating, use processes, which each have their own Python.",

    "Watch two async jobs share one thread. Job A waits 2 seconds, job B waits 1 second.",
    {
      steps: {
        lanes: ["Running", "Waiting", "Console"],
        frames: [
          { lanes: [[], [], []], note: "`asyncio.gather(job_a(), job_b())` starts both jobs." },
          { lanes: [["A"], [], ["A start"]], mark: ["A"], note: "Job A runs first and prints `A start`." },
          { lanes: [["B"], ["A"], ["A start", "B start"]], mark: ["B"], note: "A reaches `await asyncio.sleep(2)`, so it steps aside and waits. Now B runs and prints `B start`." },
          { lanes: [[], ["A", "B"], ["A start", "B start"]], note: "B awaits a 1-second sleep too. Both jobs are waiting, so nothing is running." },
          { lanes: [["B"], ["A"], ["A start", "B start", "B done"]], mark: ["B"], note: "After 1 second B wakes up and prints `B done`." },
          { lanes: [["A"], [], ["A start", "B start", "B done", "A done"]], mark: ["A"], note: "After 2 seconds A wakes up and prints `A done`." },
          { lanes: [[], [], ["A start", "B start", "B done", "A done"]], note: "The whole thing took about 2 seconds, not 3, because the waiting overlapped." },
        ],
      },
    },

    { heading: "Syntax" },
    { syntax: "from concurrent.futures import ThreadPoolExecutor, ProcessPoolExecutor\n\nwith ThreadPoolExecutor() as pool:\n    results = list(pool.map(function, items))\n\nimport asyncio\n\nasync def job():\n    await asyncio.sleep(1)\n\nasync def main():\n    await asyncio.gather(job(), job())\n\nasyncio.run(main())" },
    {
      table: [
        ["Part", "What it means"],
        ["`ThreadPoolExecutor`", "A group of threads that share the jobs"],
        ["`pool.map(f, items)`", "Runs `f` on every item and gives results in the original order"],
        ["`async def`", "Makes a function that can pause"],
        ["`await`", "Pauses here until the result is ready, and lets other jobs run"],
        ["`asyncio.gather(...)`", "Runs several `async` jobs together and collects the results"],
        ["`asyncio.run(main())`", "Starts the event loop and runs `main`"],
      ],
    },

    { heading: "Threads" },
    "`ThreadPoolExecutor` is the easy way to use threads. Here each job pretends to wait 0.2 seconds. Three jobs run together, so all of it takes about 0.2 seconds, not 0.6.",
    {
      code: `from concurrent.futures import ThreadPoolExecutor
import time

def fetch(name):
    time.sleep(0.2)
    return f"{name} done"

start = time.perf_counter()
with ThreadPoolExecutor() as pool:
    results = list(pool.map(fetch, ["a", "b", "c"]))

print(results)
print("Took about", round(time.perf_counter() - start, 1), "seconds")`,
      output: "['a done', 'b done', 'c done']\nTook about 0.2 seconds",
    },
    "Threads share memory. Two threads that change the same variable at once can give wrong results. Protect shared data with a `threading.Lock`, or better, avoid sharing.",

    { heading: "asyncio" },
    "An `async def` function is a coroutine. At each `await` it pauses and the event loop runs another job. Nothing runs at the same instant. The jobs take turns, and they only switch when one is waiting.",
    {
      code: `import asyncio

async def fetch(name):
    await asyncio.sleep(0.2)
    return f"{name} done"

async def main():
    results = await asyncio.gather(fetch("a"), fetch("b"), fetch("c"))
    print(results)

asyncio.run(main())`,
      output: "['a done', 'b done', 'c done']",
    },
    {
      sequence: {
        actors: ["Event loop", "job a", "job b"],
        steps: [
          ["Event loop", "job a", "start"],
          ["job a", "Event loop", "await sleep: pause", "reply"],
          ["Event loop", "job b", "start"],
          ["job b", "Event loop", "await sleep: pause", "reply"],
          ["Event loop", "job a", "time is up, go on"],
          ["Event loop", "job b", "time is up, go on"],
        ],
      },
      caption: "The event loop starts both jobs, then wakes each when its wait is over.",
    },
    "Only use `await` on things made for it, such as `asyncio.sleep`. Using plain `time.sleep` inside `async def` freezes every job.",

    { heading: "Processes" },
    "A process pool starts separate Python programs. Each one uses its own processor core, so calculating really runs in parallel. Code that starts processes must sit under the `__main__` check, because each new process loads the file again.",
    {
      syntax: "from concurrent.futures import ProcessPoolExecutor\n\ndef heavy(n):\n    return sum(i * i for i in range(n))\n\nif __name__ == \"__main__\":\n    with ProcessPoolExecutor() as pool:\n        results = list(pool.map(heavy, [10**6, 10**6, 10**6]))\n    print(results)",
    },
    "Processes cost more to start and cannot share variables easily. Data is copied between them. Use them for big jobs, not tiny ones.",

    { heading: "Which one?" },
    {
      tree: ["What is slow?", ["Waiting", "Threads", "asyncio"], ["Calculating", "Processes"]],
      caption: "A simple way to choose. For a few waits use threads. For thousands of waits use `asyncio`.",
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Using threads for heavy maths. The GIL means they do not run faster. Use processes.",
        "Calling `time.sleep()` inside `async def`. Use `await asyncio.sleep()`.",
        "Forgetting `await`. The function is not run. You get a coroutine object.",
        "Changing a shared variable from many threads without a lock.",
        "Starting processes without `if __name__ == \"__main__\":`.",
      ],
    },
    { note: "Do not add concurrency until a program is really too slow. Measure first. Simple code is easier to get right." },

    { heading: "Practice" },
    {
      list: [
        "Write three `async` jobs that wait 1, 2 and 3 seconds. How long does `gather` take?",
        "Change the thread example to use `time.sleep(1)` and compare with a plain loop.",
        "Run a heavy calculation in a loop, then with `ProcessPoolExecutor`, and compare times.",
      ],
    },
  ],
  // This page already runs an event loop, so it uses `await` directly. In a normal
  // file you write asyncio.run(main()), as the lesson shows.
  code: `import asyncio

# In a file you would write asyncio.run(main()).
# On this page an event loop is already running, so we can use await directly.

async def fetch(name, seconds):
    await asyncio.sleep(seconds)
    print(name, "finished")
    return name

results = await asyncio.gather(
    fetch("slow", 0.3),
    fetch("fast", 0.1),
    fetch("medium", 0.2),
)
print("Results in the order asked:", results)`,
  quiz: [
    ask("Which tool is best for heavy calculating?", ["Processes", "Threads", "`await`"], 0, "Each process has its own Python, so calculating runs in parallel."),
    ask("What does `await` do?", ["Pauses this job until the result is ready and lets others run", "Stops the whole program", "Makes the code faster by itself"], 0, "Other jobs use the waiting time."),
    ask("Why is `time.sleep()` a problem inside `async def`?", ["It freezes every job on the event loop", "It does not exist", "It needs a lock"], 0, "Use `await asyncio.sleep()` instead."),
    ask("Three jobs each wait 0.2 seconds and run together. About how long do they take?", ["0.6 seconds", "0.2 seconds", "2 seconds"], 1, "They wait at the same time."),
  ],
};

export default lesson;
