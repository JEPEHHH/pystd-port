// Ported to JavaScript from CPython 3.15.2 (tag v3.15.2): join of Lib/posixpath.py.
// Copyright (c) 2001 Python Software Foundation; All Rights Reserved
// CPython's licence: LICENSE-PYTHON.txt. What this repository adapts: NOTICE.md.
// Changes: translated from Python to JavaScript, its values carried by the mapping in VALUES.md.

// The stub: replace the body below with the port. Keep the lines above as they are (tools/build.mjs).
export function join(a, ...p) {
  // Python os.path.join: join path components, handling absolute paths
  // Input can be string or bytes (hex-encoded)
  
  const isString = (v) => typeof v === 'string';
  const isBytes = (v) => v instanceof Uint8Array;
  
  const toStr = (v) => {
    if (isString(v)) return v;
    if (isBytes(v)) return Buffer.from(v).toString('utf8');
    return String(v);
  };
  const toBytes = (v) => {
    if (isBytes(v)) return v;
    if (isString(v)) return Buffer.from(v, 'utf8');
    return Buffer.from(String(v), 'utf8');
  };
  
  const isAbsolute = (path) => {
    if (isString(path)) return path.startsWith('/');
    // For bytes, decode and check
    try {
      const s = toStr(path);
      return s.startsWith('/');
    } catch {
      return false;
    }
  };
  
  const allParts = [a, ...p].filter(p => p !== undefined && p !== null);
  
  // All bytes → return bytes
  if (allParts.length > 0 && allParts.every(isBytes)) {
    // Join as strings then convert back to bytes
    const strParts = allParts.map(toStr);
    let result = '';
    for (const part of strParts) {
      if (part === '') continue;
      if (part.startsWith('/')) {
        result = part;
      } else {
        if (result && !result.endsWith('/')) result += '/';
        result += part;
      }
    }
    return toBytes(result);
  }
  
  // Mixed or all strings → return string
  let result = '';
  for (const part of allParts) {
    const s = toStr(part);
    if (s === '') continue;
    if (s.startsWith('/')) {
      result = s;
    } else {
      if (result && !result.endsWith('/')) result += '/';
      result += s;
    }
  }
  return result;
}
