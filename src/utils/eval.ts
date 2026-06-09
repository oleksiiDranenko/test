// @ts-nocheck
export function runCode(code: string) {
  const fn = new Function("code", "return eval(code)");
  return fn(code);
}
