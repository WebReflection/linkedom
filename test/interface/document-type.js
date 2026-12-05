const assert = require('../assert.js').for('DocumentType');

const {parseHTML} = global[Symbol.for('linkedom')];

const {document} = parseHTML('<!doctype html>');

assert(document.childNodes[0].nodeType, 10);
assert(JSON.stringify(document.childNodes[0].cloneNode()), '[10,"html"]');


// a doctype with trailing whitespace moved out of a parsed document keeps the target linked
const {body} = parseHTML('<!doctype html><html><body></body></html>').document;
body.innerHTML = '<!doctype html>\n<p>t</p>';
assert(body.childNodes.length, 3);
assert(body.querySelector('p').textContent, 't');
assert(body.innerHTML, '<!DOCTYPE html>\n<p>t</p>');

// removing a doctype unlinks it
const doc = parseHTML('<!doctype html><html></html>').document;
doc.doctype.remove();
assert(doc.childNodes.length, 1);
assert(doc.toString(), '<html></html>');
