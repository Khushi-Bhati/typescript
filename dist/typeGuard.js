"use strict";
// var userdata: number | string | boolean = "livanshi";
// userdata = true;
// if (typeof userdata === "boolean") {
//   console.log("the userdata type is boolean");
// } else if (typeof userdata === "number") {
//   console.log("the userdata type is number");
// }
Object.defineProperty(exports, "__esModule", { value: true });
// function userdatatype(data: string | number) {
//   if (typeof data === "string") {
//     console.log("the name type is string");
//   } else {
//     console.log("the name type is number");
//   }
// }
// userdatatype(20);
class product1 {
}
var p1 = new product1();
class order1 {
}
var o1 = new order1();
function checkdata(data) {
    if (data instanceof product1) {
        console.log("the data type is product1 ");
    }
    else {
        console.log("the data type is order1");
    }
}
checkdata(p1);
//# sourceMappingURL=typeGuard.js.map