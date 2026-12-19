'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {estimate} = require('../src/estimate.js');
const room = {length:3, width:2, height:2.4, openings:1.8, waste:10,
  floor:{coverage:1.44, price:48}, wall:{coverage:1.2,price:35}};
test('full room with a door and different boxes', () => {
  const result = estimate(room);
  assert.deepEqual(result.rows.map(r=>r.boxes), [5,21]);
  assert.equal(result.cents,97500);
  assert.equal(result.boxes,26);
  assert.equal(result.area,28.2);
});
test('floor only ignores wall inputs', () => {
  assert.equal(estimate({...room,wall:null,height:NaN}).cents,24000);
});
test('wall only deducts openings before adding waste', () => {
  assert.ok(Math.abs(estimate({...room,floor:null}).rows[0].required - 24.42)<1e-10);
});
test('exact decimal boundary', () => {
  assert.equal(estimate({...room,width:1,length:0.1+0.2,waste:0,wall:null,floor:{coverage:0.1,price:0}}).boxes,3);
});
test('just over a box rounds up', () => {
  assert.equal(estimate({...room,length:3.000001,waste:0,wall:null,floor:{coverage:2,price:1.99}}).cents,796);
});
test('each product rounds up separately', () => {
  const product = {coverage:60,price:1};
  assert.equal(estimate({...room, floor:product,wall:product}).boxes,2);
});
for (const [label, change] of Object.entries({
  empty:{floor:null,wall:null},negative:{width:-1},infinite:{length:Infinity},
  invalid:{height:NaN},deductions:{openings:24},zero:{floor:{coverage:0,price:2}},
  tiny:{wall:{coverage:0.0001,price:1}},fractionalCent:{floor:{coverage:1,price:1.019}},
  waste:{waste:101},negativePrice:{wall:{price:-1,coverage:2}}
})) test('rejects '+label,()=>assert.throws(()=>estimate({...room,...change}),RangeError));
