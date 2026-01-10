function fruits<T>(name: T): T {
  return name;
}

var onlyfruits = fruits("apple");

function usercollection<T>(data: T): T {
  return data;
}

var datacollection = usercollection(["khushi", 50]);
