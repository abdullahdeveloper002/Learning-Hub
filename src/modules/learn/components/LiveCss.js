"use client";

import { useState } from "react";

// A real piece of page that you change with menus and sliders, with the CSS shown
// under it. The data is described in content/index.js ({ live: ... }).

// "{gap}" in a piece of CSS becomes the current value of the control called gap.
const fill = (text, values) => text.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? "");

// "a: b; c-d: e" -> { a: "b", cD: "e" } (custom properties keep their name).
function toStyle(css) {
  const style = {};
  for (const rule of css.split(";")) {
    const at = rule.indexOf(":");
    if (at < 0) continue;
    const name = rule.slice(0, at).trim();
    if (!name) continue;
    style[name.startsWith("--") ? name : name.replace(/-(\w)/g, (_, c) => c.toUpperCase())] = rule.slice(at + 1).trim();
  }
  return style;
}

const ITEM = "grid min-h-10 min-w-10 place-items-center rounded-md border border-brand bg-brand-soft px-2 font-mono text-sm text-brand-fg";

export default function LiveCss({ live }) {
  const { controls, items = ["1", "2", "3"], parent = "", child = "", code } = live;
  const [values, setValues] = useState(() => Object.fromEntries(controls.map((c) => [c.key, c.options ? (c.value ?? c.options[0]) : c.value])));
  const set = (key, value) => setValues((v) => ({ ...v, [key]: value }));

  return (
    <div className="flex flex-col gap-3">
      <div className="overflow-hidden rounded-lg border border-dashed border-border-strong bg-muted/40 p-2">
        <div style={toStyle(fill(parent, values))} role="img" aria-label={live.label ?? "A live example"}>
          {items.map((item, i) => {
            const [text, own = ""] = Array.isArray(item) ? item : [item];
            return (
              <div key={i} className={ITEM} style={toStyle(`${fill(child, values)};${fill(own, values)}`)}>
                {text}
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
        {controls.map((control) => (
          <label key={control.key} className="flex items-center gap-3 text-sm text-fg-muted">
            <span className="w-32 shrink-0 font-mono text-xs">{control.label}</span>
            {control.options ? (
              <select
                value={values[control.key]}
                onChange={(event) => set(control.key, event.target.value)}
                className="h-8 min-w-0 flex-1 rounded-md border border-border-strong bg-surface px-2 font-mono text-xs text-foreground"
              >
                {control.options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            ) : (
              <>
                <input
                  type="range"
                  min={control.min}
                  max={control.max}
                  step={control.step ?? 1}
                  value={values[control.key]}
                  onChange={(event) => set(control.key, Number(event.target.value))}
                  className="h-1.5 min-w-0 flex-1 cursor-pointer accent-brand"
                />
                <span className="w-14 shrink-0 text-right font-mono text-xs tabular-nums text-foreground">
                  {values[control.key]}
                  {control.unit}
                </span>
              </>
            )}
          </label>
        ))}
      </div>

      <pre className="overflow-x-auto rounded-md border border-border bg-muted/40 px-3 py-2 font-mono text-[0.8125rem] leading-6 text-foreground">{fill(code, values)}</pre>
    </div>
  );
}
