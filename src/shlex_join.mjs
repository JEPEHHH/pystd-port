// Ported to JavaScript from CPython 3.15.2 (tag v3.15.2): join of Lib/shlex.py.
// Copyright (c) 2001 Python Software Foundation; All Rights Reserved
// CPython's licence: LICENSE-PYTHON.txt. What this repository adapts: NOTICE.md.
// Changes: translated from Python to JavaScript, its values carried by the mapping in VALUES.md.

// The stub: replace the body below with the port. Keep the lines above as they are (tools/build.mjs).
export function join(split_command) {
  // Python shlex.join: joins a list of strings into a shell command, quoting as needed
  // Single-quote style: replace ' with '\'' and wrap in single quotes
  const quote = (s) => {
    if (s === '') return "''";
    // Check if quoting is needed: contains whitespace, quotes, or shell metacharacters
    if (/[\s'"$`()\[\]{};<>&*?|~!#\\]/.test(s)) {
      // Use single quotes, escaping internal single quotes
      return "'" + s.replace(/'/g, "'\\''") + "'";
    }
    return s;
  };
  return split_command.map(quote).join(' ');
}
