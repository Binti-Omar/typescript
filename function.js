"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// parameter type annotation
function add(a, b) {
    return a + b;
}
let sum1 = add(23, 10.2);
console.log(sum1);
// parameter type annotation with function return type
function add_values(a, b) {
    return a + b;
}
// void functions -- they don't return a value
function greeting(name) {
    console.log("hello", name);
}
greeting("binti");
//# sourceMappingURL=function.js.map