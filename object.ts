var object: { name: string; age: number } = { name: "jayant", age: 20 };

object.name = "yash";
console.log(object);

var objects: { [key: string]: string | number } = { name: "jayant", age: 20 };

objects.company = "HCL";
console.log(objects);

var objectsed: { name: string; age: number; address: {} } = {
  name: "jayant",
  age: 20,
  address: {
    hno: "23",
    city: "delhi",
  },
};
