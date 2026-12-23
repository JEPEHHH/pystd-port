// Ported to JavaScript from CPython 3.15.2 (tag v3.15.2): commonpath of Lib/posixpath.py.
// Copyright (c) 2001 Python Software Foundation; All Rights Reserved
// CPython's licence: LICENSE-PYTHON.txt. What this repository adapts: NOTICE.md.
// Changes: translated from Python to JavaScript, its values carried by the mapping in VALUES.md.

// The stub: replace the body below with the port. Keep the lines above as they are (tools/build.mjs).
export function commonpath(paths) {
  // Python os.path.commonpath: find the longest common sub-path of each pathname in paths
  // Raises ValueError if paths contain both bytes and str, or if paths is empty
  
  if (!Array.isArray(paths) || paths.length === 0) {
    throw new ValueError('commonpath() arg is an empty sequence');
  }
  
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
  
  // Check for mixed types
  const types = paths.map(p => isBytes(p) ? 'bytes' : isString(p) ? 'str' : 'other');
  if (types.some(t => t === 'other')) {
    throw new ValueError('paths must be strings or bytes');
  }
  if (new Set(types).size > 1) {
    throw new ValueError('can only mix strings with strings, bytes with bytes');
  }
  if (paths.some(p => p === '' || p === null)) {
    throw new ValueError('commonpath() arg contains empty path');
  }
  
  // Convert all to strings for comparison
  const strPaths = paths.map(toStr);
  
  // Split each path into components
  const splitPath = (p) => {
    if (p === '' || p === '/') return [];
    // Handle leading // (multiple slashes)
    let processed = p;
    let hasLeadingSlash = false;
    if (processed.startsWith('/')) {
      hasLeadingSlash = true;
      processed = processed.replace(/^(\/{2,})/, '/');
    }
    const parts = processed.split('/').filter(part => part !== '' && part !== '.');
    return hasLeadingSlash ? ['/', ...parts] : parts;
  };
  
  const splitPaths = strPaths.map(splitPath);
  
  // Find common prefix
  let common = [];
  const minLen = Math.min(...splitPaths.map(p => p.length));
  
  for (let i = 0; i < minLen; i++) {
    const component = splitPaths[0][i];
    if (splitPaths.every(p => p[i] === component)) {
      common.push(component);
    } else {
      break;
    }
  }
  
  // Reconstruct path
  let result;
  if (common.length === 0) {
    result = '';
  } else if (common[0] === '/') {
    // Starts with root
    if (common.length === 1) {
      result = '/';
    } else {
      result = '/' + common.slice(1).join('/');
    }
  } else {
    result = common.join('/');
  }
  
  if (result === '') {
    // If all paths are absolute but have no common prefix beyond root, return '/'
    if (strPaths.every(p => p.startsWith('/'))) {
      result = '/';
    } else {
      result = '';
    }
  }
  
  // Return in same type as input
  if (isBytes(paths[0])) {
    return toBytes(result);
  }
  return result;
}

class ValueError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ValueError';
  }
}
