// Experiment 7: JSON to object, JSON to date, JSON and CSV conversion.
// The hash part of the experiment is in hash.js because it needs Node.

// ---------- (a) Converting JSON text to a JavaScript object ----------

function jsonToObject() {
    var text = document.getElementById("jsonText").value;
    var output = document.getElementById("objectOutput");

    try {
        var student = JSON.parse(text);

        var lines = [];
        lines.push("Type of the parsed value: " + typeof student);
        lines.push("Keys in the object: " + Object.keys(student).join(", "));
        lines.push("");
        lines.push("Values read one by one:");

        for (var key in student) {
            if (Object.prototype.hasOwnProperty.call(student, key)) {
                lines.push("  " + key + " = " + student[key]);
            }
        }

        lines.push("");
        lines.push("Back to a JSON string:");
        lines.push(JSON.stringify(student, null, 2));

        output.textContent = lines.join("\n");
    } catch (error) {
        output.textContent = "This is not valid JSON: " + error.message;
    }
}

// ---------- (b) Converting JSON results into a date ----------

function jsonToDate() {
    var text = document.getElementById("jsonDate").value;
    var output = document.getElementById("dateOutput");

    try {
        var data = JSON.parse(text);

        // the date arrives as a string, so it has to be turned into a Date object
        var examDate = new Date(data.examDate);

        if (isNaN(examDate.getTime())) {
            output.textContent = "The value " + data.examDate + " is not a valid date";
            return;
        }

        var lines = [];
        lines.push("Value inside the JSON: " + data.examDate);
        lines.push("After new Date(): " + examDate.toString());
        lines.push("");
        lines.push("Day of the month : " + examDate.getDate());
        lines.push("Month (0 to 11)  : " + examDate.getMonth());
        lines.push("Full year        : " + examDate.getFullYear());
        lines.push("Day of the week  : " + examDate.getDay());
        lines.push("In ISO format    : " + examDate.toISOString());
        lines.push("Readable form    : " + examDate.toLocaleDateString("en-GB", {
            day: "numeric", month: "long", year: "numeric"
        }));
        lines.push("");
        lines.push("Days left from today: " + daysLeft(examDate));

        output.textContent = lines.join("\n");
    } catch (error) {
        output.textContent = "This is not valid JSON: " + error.message;
    }
}

function daysLeft(target) {
    var today = new Date();
    var oneDay = 24 * 60 * 60 * 1000;
    return Math.ceil((target - today) / oneDay);
}

// ---------- (c) JSON to CSV and CSV to JSON ----------

// Collects every key used by any of the objects, so that no column is lost.
function collectColumns(rows) {
    var columns = [];
    rows.forEach(function (row) {
        Object.keys(row).forEach(function (key) {
            if (columns.indexOf(key) === -1) {
                columns.push(key);
            }
        });
    });
    return columns;
}

// Wraps a value in quotes when it contains a comma, a quote or a new line.
function csvValue(value) {
    var text = (value === null || value === undefined) ? "" : String(value);
    if (text.indexOf(",") !== -1 || text.indexOf('"') !== -1 || text.indexOf("\n") !== -1) {
        return '"' + text.replace(/"/g, '""') + '"';
    }
    return text;
}

function jsonToCsv() {
    var output = document.getElementById("csvOutput");

    try {
        var rows = JSON.parse(document.getElementById("jsonForCsv").value);

        if (!Array.isArray(rows) || rows.length === 0) {
            output.textContent = "The JSON must be an array with at least one object";
            return;
        }

        var columns = collectColumns(rows);
        var lines = [columns.join(",")];

        rows.forEach(function (row) {
            var values = columns.map(function (column) {
                return csvValue(row[column]);
            });
            lines.push(values.join(","));
        });

        output.textContent = lines.join("\n");
    } catch (error) {
        output.textContent = "This is not valid JSON: " + error.message;
    }
}

// Splits one CSV line into fields, respecting the quotes around a field.
function splitCsvLine(line) {
    var fields = [];
    var current = "";
    var insideQuotes = false;

    for (var i = 0; i < line.length; i++) {
        var character = line.charAt(i);

        if (insideQuotes) {
            if (character === '"' && line.charAt(i + 1) === '"') {
                current += '"';
                i++;
            } else if (character === '"') {
                insideQuotes = false;
            } else {
                current += character;
            }
        } else if (character === '"') {
            insideQuotes = true;
        } else if (character === ",") {
            fields.push(current);
            current = "";
        } else {
            current += character;
        }
    }

    fields.push(current);
    return fields;
}

function csvToJson() {
    var output = document.getElementById("jsonOutput");
    var text = document.getElementById("csvInput").value.trim();

    if (text === "") {
        output.textContent = "Enter some CSV text first";
        return;
    }

    var lines = text.split(/\r?\n/);
    var headers = splitCsvLine(lines[0]);
    var records = [];

    for (var i = 1; i < lines.length; i++) {
        if (lines[i].trim() === "") {
            continue;
        }
        var fields = splitCsvLine(lines[i]);
        var record = {};

        headers.forEach(function (header, index) {
            record[header.trim()] = fields[index] === undefined ? "" : fields[index];
        });

        records.push(record);
    }

    output.textContent = JSON.stringify(records, null, 2);
}
