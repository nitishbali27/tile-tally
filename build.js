'use strict';
const fs = require('node:fs');
const path = require('node:path');
const read = name => fs.readFileSync(path.join(__dirname,'src',name),'utf8');
const html = read('page.html').replace('/* calculator */',()=>read('estimate.js'));
fs.writeFileSync(path.join(__dirname,'index.html'),html);
