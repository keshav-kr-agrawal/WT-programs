// Creates a hash from a string using crypto.createHash().
// This file has to be run with Node, because the crypto module is not
// available inside a browser page.
//
// Usage: node hash.js "Basic HTML Tags"

var crypto = require("crypto");

var text = process.argv.slice(2).join(" ");

if (text === "") {
    text = "Basic HTML Tags";
}

function makeHash(algorithm, value) {
    return crypto.createHash(algorithm).update(value, "utf8").digest("hex");
}

console.log("Input string : " + text);
console.log("Length       : " + text.length + " characters");
console.log("");
console.log("MD5          : " + makeHash("md5", text));
console.log("SHA-1        : " + makeHash("sha1", text));
console.log("SHA-256      : " + makeHash("sha256", text));
console.log("SHA-512      : " + makeHash("sha512", text));
