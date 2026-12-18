import { ask } from "@/content/ask";

const lesson = {
  id: "forms",
  title: "Forms and buttons",
  minutes: 10,
  body: [
    { definition: "A form control is an element the visitor types in or clicks: an input, a select, a checkbox, a button. Tailwind takes the browser's own look away from them, so an input starts with no border and no background. You build the look with utilities." },
    "This sounds like extra work, but it means your form looks the same in every browser. A form control also has more states than other elements: it can have focus, be invalid or be switched off. Each state needs a look.",
    {
      flow: [["Normal", "border-slate-300"], ["Focus", "focus:outline-2"], ["Invalid", "user-invalid:"], ["Switched off", "disabled:"]],
      caption: "The four looks of one input. The first is the base. The other three are variants on top of it.",
    },

    { heading: "A label and an input" },
    {
      code: `<label for="name" class="block text-sm font-medium text-slate-700">Full name</label>
<input id="name" type="text" placeholder="Sara Khan"
  class="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-500 focus:border-emerald-600 focus:outline-2 focus:outline-emerald-600" />`,
    },
    "You see a small label and under it a white box with a gray border and round corners. Click in it and the border turns green with a green outline around it.",
    {
      table: [
        ["Classes", "Why"],
        ["`block w-full`", "The input fills the width of its parent"],
        ["`border border-slate-300`", "Gives back a border. Always name the color"],
        ["`bg-white`", "Without it the input is see-through"],
        ["`px-3 py-2`", "Room around the text, and a height that a finger can tap"],
        ["`placeholder:text-slate-500`", "The color of the example text"],
        ["`focus:outline-2 focus:outline-emerald-600`", "A clear mark for the field you are typing in"],
      ],
    },
    "The `for` of the label and the `id` of the input must be the same word. Then a click on the label puts the cursor in the input, and a screen reader says the label out loud.",

    { heading: "Invalid and disabled" },
    "The browser checks inputs for you: `required` must not be empty, `type=\"email\"` must look like an email address. `user-invalid:` styles an input that fails the check, but only after the visitor has typed in it or tried to send the form.",
    {
      code: `<label for="email" class="block text-sm font-medium text-slate-700">Email</label>
<input id="email" type="email" required
  class="peer mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:outline-2 focus:outline-emerald-600 user-invalid:border-red-600" />
<p class="mt-1 hidden text-sm text-red-700 peer-user-invalid:block">Please enter an email address, such as sara@example.com.</p>

<input type="text" disabled value="Lahore"
  class="mt-4 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500" />`,
    },
    "Type a few letters in the email field and click somewhere else. The border turns red and the message appears, because the input is a `peer` and the message has `peer-user-invalid:block`. The last input is gray and cannot be changed.",
    {
      table: [
        ["Variant", "When it works"],
        ["`focus:`", "The cursor is in the field"],
        ["`invalid:`", "The value fails the check, from the first moment, also in an empty required field"],
        ["`user-invalid:`", "The value fails the check, after the visitor has used the field"],
        ["`disabled:`", "The field has the `disabled` attribute"],
        ["`placeholder:`", "Styles the example text inside the field"],
        ["`checked:`", "A checkbox or radio button is ticked"],
      ],
    },

    { heading: "Select, textarea and checkbox" },
    "A `select` and a `textarea` take the same classes as an input. For a checkbox or radio button, `accent-emerald-600` colors the tick box and `size-4` sets its size.",
    {
      code: `<select class="block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:outline-2 focus:outline-emerald-600">
  <option>Lahore</option>
  <option>Karachi</option>
</select>

<label class="mt-3 flex items-center gap-2 text-sm text-slate-700">
  <input type="checkbox" class="size-4 accent-emerald-600" />
  Send me the weekly lesson
</label>`,
    },

    { heading: "Buttons" },
    "A button class list has three parts: the shape that every button shares, a size and a kind.",
    {
      table: [
        ["Part", "Classes"],
        ["Shape, on every button", "`cursor-pointer rounded-lg font-semibold focus-visible:outline-2 focus-visible:outline-offset-2`"],
        ["Size: small", "`px-3 py-1.5 text-sm`"],
        ["Size: normal", "`px-4 py-2`"],
        ["Size: large", "`px-5 py-3 text-lg`"],
        ["Kind: main action", "`bg-emerald-700 text-white hover:bg-emerald-800`"],
        ["Kind: second action", "`border border-slate-300 bg-white text-slate-800 hover:bg-slate-100`"],
        ["Kind: danger", "`bg-red-700 text-white hover:bg-red-800`"],
        ["Switched off", "`disabled:cursor-not-allowed disabled:opacity-50`"],
      ],
    },
    {
      code: `<button class="cursor-pointer rounded-lg bg-emerald-700 px-4 py-2 font-semibold text-white hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">
  Create account
</button>
<button class="cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 font-semibold text-slate-800 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">
  Cancel
</button>
<button class="cursor-pointer rounded-lg bg-red-700 px-3 py-1.5 text-sm font-semibold text-white hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700">
  Delete
</button>`,
    },
    "A page should have one main action. Give it the filled green look and give the others the quiet look, so the eye knows where to go.",

    { heading: "Common mistakes" },
    {
      list: [
        "An input with only padding and no border or background. It is there, but nobody can see it.",
        "Using the placeholder as the label. It disappears when the visitor starts typing. Always add a real `label`.",
        "Removing the focus outline with `outline-none` and giving nothing back. Keyboard users get lost in the form.",
        "Using `invalid:` on a required field. The empty field is red before the visitor has done anything. Use `user-invalid:`.",
        "Pale gray text on a pale gray disabled field. Keep it readable: `disabled:text-slate-500` on `disabled:bg-slate-100` is enough.",
      ],
    },
    { note: "Build the form with the keyboard in mind. Press Tab from the first field to the last button. If you always see where you are, the focus styles are right." },
  ],
  code: `<!-- Try: press Create account with an empty email field. -->
<!-- Try: add the word disabled to the Create account button. -->
<!-- onsubmit keeps this demo on the page. A real form sends its data to a server. -->
<form onsubmit="event.preventDefault()" class="space-y-4 bg-slate-50 p-6">
  <div>
    <label for="name" class="block text-sm font-medium text-slate-700">Full name</label>
    <input id="name" type="text" placeholder="Sara Khan"
      class="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-500 focus:border-emerald-600 focus:outline-2 focus:outline-emerald-600" />
  </div>

  <div>
    <label for="email" class="block text-sm font-medium text-slate-700">Email</label>
    <input id="email" type="email" required
      class="peer mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-emerald-600 focus:outline-2 focus:outline-emerald-600 user-invalid:border-red-600" />
    <p class="mt-1 hidden text-sm text-red-700 peer-user-invalid:block">Please enter an email address, such as sara@example.com.</p>
  </div>

  <div>
    <label for="city" class="block text-sm font-medium text-slate-700">City</label>
    <select id="city" class="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-emerald-600 focus:outline-2 focus:outline-emerald-600">
      <option>Lahore</option>
      <option>Karachi</option>
    </select>
  </div>

  <label class="flex items-center gap-2 text-sm text-slate-700">
    <input type="checkbox" class="size-4 accent-emerald-600" />
    Send me the weekly lesson
  </label>

  <div class="flex flex-wrap gap-3">
    <button type="submit" class="cursor-pointer rounded-lg bg-emerald-700 px-4 py-2 font-semibold text-white hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 disabled:cursor-not-allowed disabled:opacity-50">
      Create account
    </button>
    <button type="button" class="cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 font-semibold text-slate-800 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">
      Cancel
    </button>
  </div>
</form>`,
  quiz: [
    ask("Why is an input with only `px-3 py-2` hard to see in a Tailwind page?", ["Tailwind hides all inputs", "Tailwind removes the browser's border and background from form controls", "Padding makes it transparent"], 1, "You give the border and the background back with classes such as `border border-slate-300 bg-white`."),
    ask("Which variant styles a wrong value only after the visitor has used the field?", ["`user-invalid:`", "`invalid:`", "`disabled:`"], 0, "`invalid:` works from the first moment. `user-invalid:` waits until the visitor has typed or tried to send."),
    ask("What connects a `label` to its input?", ["They have the same classes", "The label comes after the input", "The `for` of the label is the same as the `id` of the input"], 2, "With matching `for` and `id`, a click on the label focuses the input."),
    ask("Which classes make a small button?", ["`px-5 py-3 text-lg`", "`px-3 py-1.5 text-sm`", "`size-4`"], 1, "Less padding and smaller text give a small button."),
  ],
};

export default lesson;
