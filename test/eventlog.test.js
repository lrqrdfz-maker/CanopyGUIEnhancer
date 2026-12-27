const test = require('node:test');
const assert = require('node:assert/strict');
const { normalizeEventLogBreaks, getEventLogRows } = require('../src/eventlog.js');

test('normalizes all literal HTML break variants', function() {
    assert.equal(
        normalizeEventLogBreaks('one<br>two<BR />three<br/>four'),
        'one<br>two<br>three<br>four'
    );
});

test('decodes every encoded break, not only the first one', function() {
    assert.equal(
        normalizeEventLogBreaks('one&lt;br /&gt;two&lt;br/&gt;three&lt;br&gt;four'),
        'one<br>two<br>three<br>four'
    );
});

test('turns plain and Windows newlines into break separators', function() {
    assert.equal(
        normalizeEventLogBreaks('one\ntwo\r\nthree\rfour'),
        'one<br>two<br>three<br>four'
    );
});

test('normalizes mixed separators without changing log text', function() {
    assert.deepEqual(
        getEventLogRows('one<br>two&lt;br /&gt;three\nfour\r\nfive<br/>six'),
        ['one', 'two', 'three', 'four', 'five', 'six']
    );
});

test('keeps newlines inside HTML tags intact', function() {
    assert.equal(
        normalizeEventLogBreaks('<span title="first\nsecond">line</span>'),
        '<span title="first\nsecond">line</span>'
    );
});

test('does not split a long log into a single truncated row', function() {
    const entries = Array.from({ length: 500 }, function(_, index) {
        return 'Event ' + (index + 1) + ': diagnostic message';
    });

    assert.equal(getEventLogRows(entries.join('\n')).length, entries.length);
    assert.equal(
        getEventLogRows(entries.map(function(entry) { return entry + '&lt;br /&gt;'; }).join('')).length,
        entries.length
    );
});

test('keeps the existing blank-row filtering and content escaping', function() {
    assert.deepEqual(
        getEventLogRows('first<br><br> <br>second &amp; third'),
        ['first', 'second &amp; third']
    );
});
