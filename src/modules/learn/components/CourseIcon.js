import { Atom, Binary, BookOpen, Braces, CodeXml, Database, GitBranch, Palette, Terminal } from "lucide-react";

const ICONS = { html: CodeXml, css: Palette, javascript: Braces, dsa: Binary, git: GitBranch, python: Terminal, react: Atom, sql: Database };

export default function CourseIcon({ id, className }) {
  const Icon = ICONS[id] ?? BookOpen;
  return <Icon className={className} />;
}
