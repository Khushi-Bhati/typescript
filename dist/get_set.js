"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class empInfo {
    _name = "badshah";
    _email = "badshah@gmail.com";
    get name() {
        return "MR" + this._name;
    }
    set email(val) {
        this.email = "emp" + val;
    }
}
var emp1 = new empInfo();
emp1.email = "don@gmail.com";
console.log(emp1.name);
//# sourceMappingURL=get_set.js.map