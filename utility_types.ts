interface userData {
  name: string;
  age: number;
  employee: number;
}

var user: Partial<userData> = {
  name: "krishna",
  age: 15,
};

function getemloyeedata(data: Partial<userData>) {
  return data;
}

getemloyeedata({ name: "rishi", age: 25 });

function getemloyeesdata(data: Required<userData>) {
  return data;
}

getemloyeesdata({ name: "rishi", age: 25, employee: 40 });

// var employdata: Readonly<userData> = {
//   name: "mishi",
//   age: 25,
//   employee: 20,
// };
// employdata.name = "divya";

var userdata: Pick<userData, "name" | "age"> = {
  name: "tina",
  age: 27,
};

var collegeData: Omit<userData, "employee"> = {
  name: "siya",
  age: 30,
};

type status = "loading" | "success" | "error";

var APIcall: Exclude<status, "loading"> = "success";
APIcall = "error";
var APIcall2: Extract<status, "loading" | "error" | "success"> = "error";
APIcall2 = "error";
type RandomType = string | number | null | undefined;

// var RandomData: NonNullable<RandomType> = null
