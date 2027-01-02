const assert = require('../assert.js').for('HTMLSelectElement');

const {parseHTML} = global[Symbol.for('linkedom')];

let {document} = parseHTML('<select></select>');
let {firstElementChild: select} = document;

select.innerHTML = '<option></option><option selected value="OK"></option>';
assert(select.toString(), '<select><option></option><option selected value="OK"></option></select>');
assert(select.value, 'OK');
assert(select.options[1].selected, true);
select.options[0].selected = true;
assert(select.toString(), '<select><option selected></option><option value="OK"></option></select>');
select.options[0].selected = true;

({document} = parseHTML('<select><option></option><optgroup><option></option></optgroup></select>'));
({firstElementChild: select} = document);
assert(select.options.toString(), '<option></option>,<option></option>');
assert(select.options.length, 2);


({document} = parseHTML('<select><optgroup disabled><option>Old</option></optgroup><option disabled>Pick</option><option>  New\n York </option><option value="">None</option></select>'));
({firstElementChild: select} = document);
assert(select.value, 'New York', 'first enabled option, value from its text');
select.options[3].selected = true;
assert(select.value, '', 'empty value attribute wins over the text');

({document} = parseHTML('<select multiple><option>a</option></select>'));
assert(document.firstElementChild.value, undefined);
