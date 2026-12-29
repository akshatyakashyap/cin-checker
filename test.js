// node test.js
const assert = require('assert'), {parse, parseList} = require('./cin.js');
const p = s => parse(s, 2026);
let r = p('L17110MH1973PLC019786');
assert(r.valid && r.listed && r.state==='Maharashtra' && r.year===1973 && r.type==='Public limited company');
assert(p(' u72200ka2009ptc049889, ').valid);
assert(p('AAA-1234').valid && p('AAA-1234').kind==='llp');
assert(p('AAB1234').suggestion==='AAB-1234');
assert(!p('AA-12345').valid);
assert.strictEqual(p('U74999DL2O15OPC123456').suggestion,'U74999DL2015OPC123456');
assert(/XX/.test(p('L17110XX1973PLC019786').errors[0]));
assert(/1 missing/.test(p('L17110MH1973PLC01978').errors[0]));
assert(/future/.test(p('L17110MH2030PLC019786').errors[0]));
assert(!p('hello').valid && /FCRN/.test(p('F01234').errors[0]));
assert(!p('X'.repeat(5000)).valid);
const l = parseList('1. Acme, L17110MH1973PLC019786\n\nAAA-1234\r\nAAA-1234', 2026);
assert(l.length===3 && l[0].valid && l[1].line===3 && /Repeat/.test(l[2].warnings[0]));
assert.strictEqual(parseList('  \n\n').length,0);
console.log('All tests passed');
