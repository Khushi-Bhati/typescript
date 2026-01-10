interface data {
  name: String;
  displayteachersname(): void;
}

class collegeData implements data {
  name: string;
  constructor(cName: string) {
    this.name = cName;
  }
  displayteachersname(): void {
    console.log("display teacher name");
  }
}

var collegename = new collegeData("AII");

collegename.displayteachersname();
