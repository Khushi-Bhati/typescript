class empInfo {
  _name: string = "badshah";
  _email: string = "badshah@gmail.com";
  get name() {
    return "MR" + this._name;
  }
  set email(val: string) {
    this.email = "emp" + val;
  }
}

var emp1 = new empInfo();
emp1.email = "don@gmail.com";
console.log(emp1.name);
