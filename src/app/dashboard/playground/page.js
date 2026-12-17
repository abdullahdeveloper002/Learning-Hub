import PlaygroundView from "@/modules/learn/components/PlaygroundView";

export const metadata = { title: "Playground" };

// When a phone's keyboard opens, the page shrinks to the space above it, so the
// code you are typing is never behind the keyboard.
export const viewport = { interactiveWidget: "resizes-content" };

export default function PlaygroundPage() {
  return <PlaygroundView />;
}
