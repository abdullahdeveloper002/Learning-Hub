import { ask } from "@/content/ask";

const lesson = {
  id: "fetch",
  title: "Fetch and network requests",
  minutes: 9,
  body: [
    { definition: "`fetch` is a built-in function that asks a server for data, or sends data to it. It gives back a promise for the answer." },
    "The answer arrives in two stages. First comes the response, with its status. Then you read the body, which takes a second `await`.",
    { flow: ["fetch(url)", "Response", "response.json()", "Your data"], caption: "Two awaits: one for the response, one for its body" },

    "Watch the two stages of a `fetch`.",
    {
      steps: {
        lanes: ["Your code", "Network"],
        frames: [
          { lanes: [["fetch(url)"], []], mark: ["fetch(url)"], note: "You call `fetch(url)`. It starts a request and gives you a promise." },
          { lanes: [["waiting"], ["request"]], mark: ["request"], note: "The request travels to the server. Your code waits at `await`, but the page does not freeze." },
          { lanes: [["waiting"], ["reply"]], mark: ["reply"], note: "The server answers with a reply, with its status and headers." },
          { lanes: [["Response"], []], mark: ["Response"], note: "The first `await` finishes. You have a `Response`. You can check `response.ok`, but the body has not been read yet." },
          { lanes: [["data"], []], mark: ["data"], note: "`await response.json()` reads the body and turns it into data you can use." },
        ],
      },
    },
    { heading: "Syntax" },
    { syntax: "const response = await fetch(url, options);\n\nresponse.status\nresponse.ok\nconst data = await response.json();" },
    {
      table: [
        ["Part", "What it means"],
        ["`url`", "The address to ask"],
        ["`options`", "Optional. The method, headers and body of the request"],
        ["`status`", "A number such as `200` (fine) or `404` (not found)"],
        ["`ok`", "`true` when the status is from 200 to 299"],
        ["`json()`", "Reads the body and turns the JSON text into a value"],
      ],
    },

    { heading: "When to use fetch" },
    {
      list: [
        "To load posts, products or weather without reloading the page.",
        "To send a form to a server and stay on the page.",
        "To check again and again for new information.",
      ],
    },

    { heading: "Examples" },
    "A `data:` address holds its answer inside itself. It is handy for trying `fetch` without a server.",
    {
      code: `async function main() {
  const url = 'data:application/json,{"name":"Muhammad Abdullah"}';
  const response = await fetch(url);
  console.log(response.status, response.ok);

  const user = await response.json();
  console.log(user.name);
}

main();`,
      output: "200 true\nMuhammad Abdullah",
    },
    "A page that is not found does not make `fetch` fail, so check `ok` yourself. Here a response is built by hand to show it.",
    {
      code: `async function main() {
  const response = new Response("No such page", { status: 404 });

  console.log(response.ok, response.status);
  console.log(await response.text());
}

main();`,
      output: "false 404\nNo such page",
    },
    "To send data, say which method to use and turn your object into JSON text. This needs a real server.",
    {
      code: `async function saveTask(title) {
  const response = await fetch("https://example.com/api/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });

  if (!response.ok) {
    throw new Error("Request failed: " + response.status);
  }
  return response.json();
}`,
    },

    { heading: "Reading the body" },
    {
      table: [
        ["Method", "Gives you"],
        ["`response.text()`", "The body as a string"],
        ["`response.json()`", "The value that the JSON text describes"],
        ["`response.blob()`", "Raw data, such as an image"],
        ["`response.formData()`", "Form fields"],
        ["`response.arrayBuffer()`", "Raw bytes"],
      ],
    },
    "You can read the body of one response only once.",

    { heading: "Common mistakes" },
    {
      list: [
        "Forgetting the second `await`, so you get a promise and not the data.",
        "Expecting `catch` to run for a `404` or `500`. Check `response.ok`.",
        "Sending an object as the body without `JSON.stringify`.",
        "Writing secret keys in page code. Every visitor can read them.",
      ],
    },
    { heading: "Practice" },
    {
      list: [
        "Fetch a `data:` address that holds a list of three names, and print each one.",
        "Add `try` and `catch`, and use an address that cannot be reached.",
        "Fetch the same address every 5 seconds with `setInterval`.",
      ],
    },
    { note: "A server must allow requests from other websites (this is called CORS). If it does not, the browser blocks the answer." },
  ],
  code: `async function main() {
  try {
    const url = 'data:application/json,["Rice","Dates","Tea"]';
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Status " + response.status);
    }

    const items = await response.json();
    for (const item of items) console.log(item);
  } catch (error) {
    console.log("Could not load:", error.message);
  }
}

main();`,
  quiz: [
    ask("What does `fetch` return?", ["The data itself", "A promise for a response", "A string"], 1, "Use `await` or `then` to get the response."),
    ask("What does `response.ok` tell you?", ["The status is from 200 to 299", "The body is JSON", "The internet is fast"], 0, "A `404` gives `false`."),
    ask("How do you get an object from a JSON response?", ["`response.object`", "`JSON.stringify(response)`", "`await response.json()`"], 2, "`json()` reads the body and parses it."),
    ask("Does `fetch` reject on a `404` page?", ["Yes", "No, you must check the status", "Only for images"], 1, "It rejects when the request itself fails, such as with no network."),
  ],
};

export default lesson;
