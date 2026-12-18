import { Atom, Binary, BookOpen, Braces, CodeXml, Database, FileType, GitBranch, Palette, Server, Terminal, Wind } from "lucide-react";

const ICONS = {
  html: CodeXml,
  css: Palette,
  javascript: Braces,
  dsa: Binary,
  git: GitBranch,
  python: Terminal,
  react: Atom,
  sql: Database,
  typescript: FileType,
  nodejs: Server,
  tailwind: Wind,
};

export default function CourseIcon({ id, className }) {
  const Icon = ICONS[id] ?? BookOpen;
  return <Icon className={className} />;
}
