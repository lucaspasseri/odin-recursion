const { compare } = require("./util");
const { fibs, fibsRec, fibsRecWithConsoleMessage } = require("./fibonacci");

const tests = [-3, 0, 1, 2, 3, 8, 20, 40, 80];

compare(fibs, fibsRec, tests);
console.log("------------------------------");
fibsRecWithConsoleMessage(8);
