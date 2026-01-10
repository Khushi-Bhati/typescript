type data = {
  name: string;
  age: number;
};

var datacollection: {
  name: "khushi";
  age: 20;
};

var personData: keyof data;

personData = "name";
personData = "age";
console.log(personData);
