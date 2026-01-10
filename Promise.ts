function complexlogic(): Promise<string> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("result is here");
    }, 2000);
  });
}

complexlogic().then((result: string) => {
  console.log(result);
});

// function test2() {
//   console.log("test2  function");
// }
