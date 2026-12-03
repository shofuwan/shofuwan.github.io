// Code-native SVG. No raster image, icon package, or network dependency.
function mos(id, x, y, pmos = false, mirrored = false) {
  return `<g class="mos-device" data-transistor="${id}" data-kind="${pmos ? 'pmos' : 'nmos'}" transform="translate(${x} ${y}) scale(${mirrored ? -1 : 1} 1)">
    <path class="circuit-wire" d="M6 -20 V-10 H0 M0 -10 V10 M0 10 H6 V20 M-7 -11 V11 M-18 0 H-7"/>
    ${pmos ? '<circle class="mos-bubble" cx="-12" cy="0" r="2.3"/>' : ''}
  </g>`;
}

// NMOS input pair M1/M2, PMOS mirror M3/M4, NMOS tail M5.
// Topology reference: https://iic-jku.github.io/analog-circuit-design/slides/ota_basic.html
export function otaMarkup() {
  return `<svg class="circuit-svg ota-svg" viewBox="0 0 320 220" aria-hidden="true" focusable="false">
    <path class="circuit-wire" d="M108 20 H192 M126 20 V34 M174 20 V34 M126 74 V90 M174 74 V90 M126 82 H150 V54 M126 130 V142 H174 V130 M150 142 V146 M150 186 V202 M140 202 H160 M144 207 H156 M148 212 H152 M78 110 H102 M198 110 H220 V124 M110 166 H126 M174 82 H230 V110 H238"/>
    ${mos('M3', 132, 54, true, true)}
    ${mos('M4', 168, 54, true)}
    ${mos('M1', 120, 110)}
    ${mos('M2', 180, 110, false, true)}
    ${mos('M5', 144, 166)}
    <g class="circuit-junction"><circle cx="126" cy="82" r="2.3"/><circle cx="150" cy="54" r="2.3"/><circle cx="150" cy="142" r="2.3"/><circle cx="174" cy="82" r="2.3"/></g>
    <g class="circuit-label"><text x="150" y="14" text-anchor="middle">VDD</text><text x="99" y="44">M3</text><text x="184" y="44">M4</text><text x="101" y="94">M1</text><text x="184" y="94">M2</text><text x="161" y="170">M5</text><text x="68" y="171">Vbias</text><text x="205" y="139">Vcm</text><text x="165" y="207">VSS</text><text x="9" y="86">Vin+</text><text x="249" y="76">Vout</text></g>
    <path class="wave-axis" d="M8 110 H72 M244 110 H308"/>
    <path class="circuit-wave wave-input" data-wave="input"/>
    <path class="circuit-wave wave-output" data-wave="output"/>
  </svg>`;
}

function gate(kind, x, y) {
  const isAnd = kind === 'AND' || kind === 'NAND';
  const shape = isAnd
    ? `M${x} ${y} H${x + 24} A16 16 0 0 1 ${x + 24} ${y + 32} H${x} Z`
    : `M${x} ${y} Q${x + 14} ${y + 16} ${x} ${y + 32} Q${x + 29} ${y + 34} ${x + 44} ${y + 16} Q${x + 29} ${y - 2} ${x} ${y} Z`;
  return `<g class="logic-gate" data-gate="${kind}">
    <path class="circuit-wire" d="M${x - 4} ${y + 8} H${x + 6} M${x - 4} ${y + 24} H${x + 6}${kind === 'AND' ? ` M${x + 40} ${y + 16} H${x + 44}` : ''}"/>
    <path class="gate-body" d="${shape}"/>
    ${kind === 'XOR' ? `<path class="circuit-wire" d="M${x - 5} ${y} Q${x + 9} ${y + 16} ${x - 5} ${y + 32}"/>` : ''}
    ${kind === 'NAND' ? `<circle class="gate-body" cx="${x + 44}" cy="${y + 16}" r="3.6"/>` : ''}
    <text class="gate-label" x="${x + 20}" y="${y + 49}" text-anchor="middle">${kind}</text>
  </g>`;
}

export function logicMarkup() {
  return `<svg class="circuit-svg logic-svg" viewBox="0 0 320 220" aria-hidden="true" focusable="false">
    <g class="logic-led" data-led=""><circle class="led-halo" cx="289" cy="80" r="28"/><circle class="led-lens" cx="289" cy="80" r="13"/><path class="led-highlight" d="M282 76 Q285 70 291 73"/></g>
    <g class="logic-wires">
      <path class="logic-wire" data-net="a" d="M14 32 H64"/>
      <path class="logic-wire" data-net="b" d="M14 48 H64 M42 48 V112 H64"/>
      <path class="logic-wire" data-net="c" d="M14 128 H64 M30 128 V176 H212 V88 H224"/>
      <path class="logic-wire" data-net="and" d="M108 40 H136 V72 H156"/>
      <path class="logic-wire" data-net="or" d="M108 120 H144 V88 H156"/>
      <path class="logic-wire" data-net="nand" d="M204 80 H214 V72 H224"/>
      <path class="logic-wire" data-net="y" d="M268 80 H276"/>
      <circle class="logic-junction" data-net="b" cx="42" cy="48" r="2.5"/><circle class="logic-junction" data-net="c" cx="30" cy="128" r="2.5"/>
    </g>
    ${gate('AND', 64, 24)}${gate('OR', 64, 104)}${gate('NAND', 156, 64)}${gate('XOR', 224, 64)}
    <g class="circuit-label"><text x="8" y="21">A</text><text x="8" y="68">B</text><text x="8" y="151">C</text><text x="289" y="119" text-anchor="middle">LED</text></g>
    <text class="logic-status" data-logic-status="" x="160" y="207" text-anchor="middle"></text>
  </svg>`;
}
