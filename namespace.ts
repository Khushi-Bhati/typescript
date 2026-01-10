namespace userNameSpace {
  export class Auth {
    login() {
      console.log("user login function");
    }
  }
  export function getlist() {
    console.log("list of user");
  }
}

namespace Adminuser {
  class Auth {
    login() {
      console.log("user login function");
    }
  }
  function getlist() {
    console.log("list of user");
  }
}

var data = new userNameSpace.Auth();
data.login();
userNameSpace.getlist();
