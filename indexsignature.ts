// type data = {
//     name: string,
//     age: 20,

// }

// var persondata:data = {
//     name: "khushi",
//     age: 20,
//     address:"delhi"
// }

type data = {
  name: string;
  age: 20;
  [key: string]: string | number;
};

var persondata: data = {
  name: "khushi",
  age: 20,
  address: "delhi",
};
