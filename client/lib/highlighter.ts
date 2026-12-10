import * as React from "react";

export type HighlightResult = {
  lines: React.ReactNode[];
  state?: unknown;
};

export type Highlighter = {
  highlight(code: string, state?: unknown): HighlightResult;
};

/**
 * Lazy-loads a syntax highlighter for the given language.
 * Returns null if the language is not supported or highlighting fails.
 */
export async function loadHighlighter(language: string): Promise<Highlighter | null> {
  // Stub — returns a plain-text highlighter that splits code into lines.
  // Replace with a real implementation (e.g. shiki/lowlight) when needed.
  return {
    highlight(code: string): HighlightResult {
      const lines = code.split("\n").map((line, i) =>
        React.createElement("span", { key: i }, line)
      );
      return { lines };
    },
  };
}
