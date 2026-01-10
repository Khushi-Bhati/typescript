"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function complexlogic() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("result is here");
        }, 2000);
    });
}
complexlogic().then((result) => {
    console.log(result);
});
// function test2() {
//   console.log("test2  function");
// }
//# sourceMappingURL=Promise.js.map