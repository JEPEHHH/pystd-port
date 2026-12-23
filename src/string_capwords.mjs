// Ported to JavaScript from CPython 3.15.2 (tag v3.15.2): capwords of Lib/string/__init__.py.
// Copyright (c) 2001 Python Software Foundation; All Rights Reserved
// CPython's licence: LICENSE-PYTHON.txt. What this repository adapts: NOTICE.md.
// Changes: translated from Python to JavaScript, its values carried by the mapping in VALUES.md.

// The stub: replace the body below with the port. Keep the lines above as they are (tools/build.mjs).
export function capwords(s, sep = null) {
  if (typeof s !== 'string') throw new TypeError('capwords() argument must be a string');
  // Python: str.split() splits on whitespace when sep is None; otherwise splits on the given separator
  // Python's split() without sep strips leading/trailing whitespace and never produces empty strings
  const raw = sep === null ? s.split(/\s+/) : s.split(sep);
  const words = sep === null ? raw.filter(w => w.length > 0) : raw;
  // Python: str.capitalize() makes first char uppercase, rest lowercase
  const capitalized = words.map(word => {
    if (word.length === 0) return word;
    return word[0].toUpperCase() + word.slice(1).toLowerCase();
  });
  // Python: str.join() with sep (default single space when sep was None)
  return capitalized.join(sep === null ? ' ' : sep);
}
