class Company {
  static name: string = "kiara";
  location = "noida";
  static getName() {
    return location;
  }
}

var C1 = new Company();
console.log(Company.name);
console.log(Company.getName());
