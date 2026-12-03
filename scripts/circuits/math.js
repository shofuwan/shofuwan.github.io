// Boolean connections shared by the animation and its truth-table test.
export function evaluateLogic(a, b, c) {
  const and = a && b;
  const or = b || c;
  const nand = !(and && or);
  return { a, b, c, and, or, nand, y: nand !== c };
}

export function sineSamples(width, baseline, amplitude, phase = 0) {
  return Array.from({ length: 65 }, (_, i) => {
    const fraction = i / 64;
    return [fraction * width, baseline - amplitude * Math.sin(fraction * Math.PI * 2 + phase)];
  });
}

export function wavePath(x, baseline, amplitude, phase) {
  return sineSamples(64, baseline, amplitude, phase)
    .map(([px, py], i) => `${i ? 'L' : 'M'}${(x + px).toFixed(2)} ${py.toFixed(2)}`).join(' ');
}
