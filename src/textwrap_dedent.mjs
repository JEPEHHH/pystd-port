// Ported to JavaScript from CPython 3.15.2 (tag v3.15.2): dedent of Lib/textwrap.py.
// Copyright (c) 2001 Python Software Foundation; All Rights Reserved
// Copyright (C) 1999-2001 Gregory P. Ward.
// Copyright (C) 2002 Python Software Foundation.
// Written by Greg Ward <gward@python.net>
// CPython's licence: LICENSE-PYTHON.txt. What this repository adapts: NOTICE.md.
// Changes: translated from Python to JavaScript, its values carried by the mapping in VALUES.md.

/**
 * Remove any common leading whitespace from every line in `text`.
 *
 * This can be used to make triple-quoted strings line up with the left
 * edge of the display, while still presenting them in the source code
 * in indented form.
 *
 * Note that tabs and spaces are both treated as whitespace, but they
 * are not equal: the lines "  hello" and "\thello" are
 * considered to have no common leading whitespace.
 *
 * Entirely blank lines are normalized to a newline character.
 */
export function dedent(text) {
  const lines = text.split('\n');

  // Get length of leading whitespace, inspired by os.path.commonprefix().
  const nonBlankLines = lines.filter(l => l && l.trim() !== '');
  const l1 = nonBlankLines.length > 0 ? nonBlankLines.reduce((a, b) => a < b ? a : b) : '';
  const l2 = nonBlankLines.length > 0 ? nonBlankLines.reduce((a, b) => a > b ? a : b) : '';
  let margin = 0;
  for (let i = 0; i < l1.length; i++) {
    const c = l1[i];
    if (c !== l2[i] || (c !== ' ' && c !== '\t')) {
      break;
    }
    margin = i + 1;
  }

  return lines.map(l => {
    if (l.trim() === '') return '';
    return l.slice(margin);
  }).join('\n');
}
