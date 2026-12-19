// All measurements in metres, areas in m², prices in AUD per box.
'use strict';
function estimate(input) {
  function check(value, name, max, positive = false) {
    if (!Number.isFinite(value) || value < 0 || value > max || (positive && !value)) {
      throw RangeError(name + (positive ? ' must be above 0 and up to ' : ' must be between 0 and ') + max + '.');
    }
    return value;
  }
  const l = check(input.length, 'Length', 100, true);
  const w = check(input.width, 'Width', 100, true);
  const waste = check(input.waste, 'Waste allowance', 100);
  const rows = [];
  function add(name, area, product) {
    const coverage = check(product.coverage, name + ' coverage', 100, true);
    if (coverage < 0.001) throw RangeError('Box coverage must be at least 0.001 m².');
    const price = check(product.price, name + ' price', 100000);
    if (Math.abs(Math.round(price * 100) - price * 100) > 1e-7)
      throw RangeError('Use no more than two decimal places for prices.');
    const required = area * (1 + waste / 100);
    const quotient = required / coverage;
    // Avoid charging for an extra box at a floating-point boundary.
    const nearest = Math.round(quotient);
    const boxes = nearest > 0 && Math.abs(quotient - nearest) <= 8 * Number.EPSILON * quotient
      ? nearest : Math.ceil(quotient);
    const cents = boxes * Math.round(price * 100);
    if (!Number.isSafeInteger(cents)) throw RangeError('This estimate is too large.');
    rows.push({name, area, required, boxes, purchased: boxes * coverage, cents});
  }
  if (input.floor) add('Floor', l * w, input.floor);
  if (input.wall) {
    const h = check(input.height, 'Tiled height', 20, true);
    const openings = check(input.openings, 'Wall deductions', 8000);
    const area = 2 * (l + w) * h - openings;
    if (area <= 1e-10) throw RangeError('Deductions must be smaller than the tiled wall area.');
    add('Walls', area, input.wall);
  }
  if (!rows.length) throw RangeError('Select a surface to tile.');
  const total = key => rows.reduce((sum, row) => sum + row[key], 0);
  return {rows, area: total('area'), boxes: total('boxes'), cents: total('cents')};
}
if (typeof module !== 'undefined') module.exports = {estimate};
