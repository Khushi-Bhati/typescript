var username: string = "khushi";
console.log(username);

var age: number = 20;
console.log(age);

var num: number = 10;
var num: number = 10.2;

var isLogin: boolean = true;

var data = "";
var data1: null = null;
var student: undefined = undefined;
var numbers: number[] = [1, 2, 3];
var studentname: Array<string> = ["khushi", "amita"];
var person: [string, number, boolean] = ["khushi", 20, true];
var obj: { name: string; age: number } = { name: "lavi", age: 30 };
var value: any = "hello";
var x: any = 20;
var input: unknown = "kiara";
if (typeof input === "string") {
  console.log(input);
}
var datanumbers: string | number = 20;

type employee = { name: string };
type department = { depy: number };

type info = employee & department;
var empinfo: info = { name: "lavi", depy: 30 };

type ID = string | number;

var empID: ID = 10;

var add: (a: number, b: number) => number;
add = (a, b) => a + b;
