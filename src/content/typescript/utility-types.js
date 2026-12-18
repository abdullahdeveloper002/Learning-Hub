import { ask } from "@/content/ask";

const lesson = {
  id: "utility-types",
  title: "Utility types",
  minutes: 9,
  body: [
    { definition: "Utility types are generic types that come with TypeScript. Each one takes a type and gives back a changed copy of it." },
    "An app has one `User` type, but it needs many forms of it. A form to edit a user sends only some properties. A list shows only the name. Writing each form by hand means the same properties in many places. A utility type builds each form from the one `User` type.",
    {
      compare: [
        { title: "User", lines: ["`id: number`", "`fullName: string`", "`email: string`"] },
        { title: "Partial<User>", lines: ["`id?: number`", "`fullName?: string`", "`email?: string`"] },
        { title: "Pick<User, \"id\">", lines: ["`id: number`"] },
      ],
      caption: "One type, written once. The others are made from it.",
    },

    "You use them like any generic type: the name, then the type arguments in angle brackets, such as `Partial<User>`. There is nothing to import.",

    { heading: "Partial and Required" },
    "`Partial<Type>` makes every property optional. It fits a function that updates some properties and keeps the rest. `Required<Type>` does the opposite and makes every property required.",
    {
      code: `type User = { id: number; fullName: string; email: string };

function update(user: User, changes: Partial<User>): User {
  return { ...user, ...changes };
}

const omar: User = { id: 2, fullName: "Omar Ali", email: "omar@example.com" };
console.log(update(omar, { email: "omar.ali@example.com" }));`,
      output: "{\"id\":2,\"fullName\":\"Omar Ali\",\"email\":\"omar.ali@example.com\"}",
    },

    { heading: "Readonly" },
    "`Readonly<Type>` makes every property read-only. TypeScript then refuses any assignment to them.",
    {
      code: `type User = { id: number; fullName: string; email: string };

const admin: Readonly<User> = { id: 1, fullName: "Sara Khan", email: "sara@example.com" };

admin.email = "new@example.com";
// Error: Cannot assign to 'email' because it is a read-only property.`,
    },

    { heading: "Pick and Omit" },
    "`Pick<Type, Keys>` keeps only the keys you name. `Omit<Type, Keys>` keeps everything except them. Name several keys with a union.",
    {
      code: `type User = { id: number; fullName: string; email: string };

type UserCard = Pick<User, "id" | "fullName">; // { id: number; fullName: string }
type NewUser = Omit<User, "id">; // { fullName: string; email: string }

const card: UserCard = { id: 3, fullName: "Ayesha Malik" };
const signup: NewUser = { fullName: "Muhammad Abdullah", email: "abdullah@example.com" };

console.log(card);
console.log(signup);`,
      output: "{\"id\":3,\"fullName\":\"Ayesha Malik\"}\n{\"fullName\":\"Muhammad Abdullah\",\"email\":\"abdullah@example.com\"}",
    },

    { heading: "Record" },
    "`Record<Keys, ValueType>` is an object type where every key has the same type of value. With `string` keys it describes a lookup table of any size.",
    {
      code: `const marks: Record<string, number> = {
  math: 82,
  english: 74,
};
marks.science = 91;

console.log(marks);`,
      output: "{\"math\":82,\"english\":74,\"science\":91}",
    },
    "With a union as the keys, every member of the union must be there. Forget one and you get an error.",
    {
      code: `type Day = "sat" | "sun";

const opening: Record<Day, string> = {
  sat: "10:00",
  sun: "closed",
};

console.log(opening.sat);`,
      output: "10:00",
    },

    { heading: "ReturnType" },
    "`ReturnType<FunctionType>` gives the type a function returns. Use it with `typeof` when you have the function and not its type.",
    {
      code: `function makeOrder(item: string, quantity: number) {
  return { item, quantity, paid: false };
}

type Order = ReturnType<typeof makeOrder>;
// { item: string; quantity: number; paid: boolean }

const order: Order = makeOrder("Notebook", 2);
order.paid = true;
console.log(order);`,
      output: "{\"item\":\"Notebook\",\"quantity\":2,\"paid\":true}",
    },

    { heading: "Reference" },
    {
      table: [
        ["Utility type", "What it gives"],
        ["`Partial<T>`", "Every property optional"],
        ["`Required<T>`", "Every property required"],
        ["`Readonly<T>`", "Every property read-only"],
        ["`Pick<T, K>`", "Only the keys `K`"],
        ["`Omit<T, K>`", "Everything except the keys `K`"],
        ["`Record<K, V>`", "An object with keys `K` and values `V`"],
        ["`ReturnType<F>`", "The type the function type `F` returns"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Copying a type by hand to remove one property. `Omit<User, \"id\">` stays correct when `User` changes.",
        "Writing `ReturnType<makeOrder>`. It needs a type, so write `ReturnType<typeof makeOrder>`.",
        "Thinking `Readonly` protects the object when the program runs. It is a check by TypeScript only. `Object.freeze` is the JavaScript tool.",
        "Expecting `Readonly` to go deep. Only the first level is read-only. An array inside can still be changed.",
      ],
    },
  ],
  code: `type Product = { id: number; title: string; price: number; inStock: boolean };

// A new product has no id yet.
type NewProduct = Omit<Product, "id">;

// An edit may change any of the other properties.
type ProductEdit = Partial<NewProduct>;

function addProduct(id: number, details: NewProduct): Product {
  return { id, ...details };
}

function editProduct(product: Product, edit: ProductEdit): Product {
  return { ...product, ...edit };
}

const pen = addProduct(1, { title: "Pen", price: 50, inStock: true });
console.log(pen);

// Try: change the title too, in the same edit.
console.log(editProduct(pen, { price: 45 }));`,
  quiz: [
    ask("How do you get the type that the function `makeOrder` returns?", ["`ReturnType<makeOrder>`", "`ReturnType<typeof makeOrder>`", "`typeof makeOrder()`"], 1, "`ReturnType` needs a function type, and `typeof makeOrder` gives it."),
    ask("What does `Record<string, number>` describe?", ["An array of numbers", "A tuple of a string and a number", "An object with string keys and number values"], 2, "`Record<Keys, ValueType>` is an object type with one value type for all keys."),
    ask("`User` has `id`, `fullName` and `email`. What does `Omit<User, \"id\">` contain?", ["`fullName` and `email`", "Only `id`", "All three, with `id` optional"], 0, "`Omit` keeps everything except the keys you name."),
    ask("Which type makes every property of `User` optional?", ["`Required<User>`", "`Partial<User>`", "`Pick<User>`"], 1, "`Partial` adds `?` to every property."),
  ],
};

export default lesson;
