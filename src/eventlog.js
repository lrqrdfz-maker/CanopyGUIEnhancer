/**
 * Normalize the line breaks used by the Canopy Event Log.
 *
 * The log is normally separated by literal <br> tags, but some firmware
 * versions return the breaks HTML-encoded or as plain newlines. Normalize
 * all of them to a single canonical separator before splitting the log.
 *
 * @param {string} html
 * @returns {string}
 */
function normalizeEventLogBreaks(html) {
    return String(html)
        .replace(/&lt;br\s*\/?&gt;/gi, '<br>')
        .replace(/<br\s*\/?>/gi, '<br>')
        .replace(/(<[^>]+>)|(?:\r\n|\r|\n)/g, function(match, tag) {
            return tag || '<br>';
        });
}

/**
 * Split normalized Event Log HTML into non-empty log entries.
 *
 * @param {string} html
 * @returns {string[]}
 */
function getEventLogRows(html) {
    return normalizeEventLogBreaks(html).split('<br>').filter(function(row) {
        return row !== '' && row !== ' ';
    });
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        normalizeEventLogBreaks: normalizeEventLogBreaks,
        getEventLogRows: getEventLogRows
    };
}
