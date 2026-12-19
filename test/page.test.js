// Exercise the bundled UI event handlers with a small in-memory DOM.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = name => fs.readFileSync(path.join(__dirname,'..',name),'utf8');
const html = read('index.html');
test('standalone file matches source',()=>{
  assert.equal(html,read('src/page.html').replace('/* calculator */',()=>read('src/estimate.js')));
});
function setup() {
  const elements = {};
  const node = () => ({
    children:[],style:{},
    addEventListener(event,fn){this[event]=fn},
    replaceChildren(){this.children=[]},
    append(child){this.children.push(child)},
    select(){this.selected=true},focus(){}
  });
  for(const [tag,id] of html.matchAll(/<[^>]+ id="([^"]+)"[^>]*>/g)) {
    elements[id]=Object.assign(node(),{checked:tag.includes(' checked'),
      valueAsNumber:Number(tag.match(/value="([^"]+)"/)?.[1])});
  }
  const dom = {getElementById:id=>elements[id],querySelectorAll:()=>[],createElement:node};
  vm.runInNewContext(html.split('<script>')[1].split('</script>')[0],
    {document:dom,clearTimeout, navigator:{}});
  return elements;
}
test('example renders both products and updates on selection',()=>{
  const e=setup();
  assert.equal(e.total.textContent,'$975.00');
  assert.equal(e.list.children.length,2);
  e.wall.checked=false;
  e.inputs.input();
  assert.equal(e.total.textContent,'$240.00');
  assert.equal(e.list.children.length,1);
  assert.equal(e.wallFields.hidden,true);
  e.floor.checked=false;
  e.inputs.input();
  assert.equal(e.copy.disabled,true);
  assert.equal(e.plain.value,'');
});
test('invalid deductions block printing and corrected numbers update copy text',async()=>{
  const e=setup();
  e.openings.valueAsNumber=24;
  e.inputs.input();
  assert.equal(e.print.disabled,true);
  e.openings.valueAsNumber=0;
  e.wallCost.valueAsNumber=10;
  e.inputs.input();
  assert.equal(e.print.disabled,false);
  assert.equal(e.total.textContent,'$460.00');
  await e.copy.onclick();
  assert.match(e.plain.value,/22 boxes/);
  assert.equal(e.plain.selected,true);
});
