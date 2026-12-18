import * as main from "./main.js";

let testTD = main.todoItem("first");
testTD.setInstruction("new inst.");

let stringTestTD = JSON.stringify(testTD);
console.log(stringTestTD);

console.log(toObject(stringTestTD));
