"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var userNameSpace;
(function (userNameSpace) {
    class Auth {
        login() {
            console.log("user login function");
        }
    }
    userNameSpace.Auth = Auth;
    function getlist() {
        console.log("list of user");
    }
    userNameSpace.getlist = getlist;
})(userNameSpace || (userNameSpace = {}));
var Adminuser;
(function (Adminuser) {
    class Auth {
        login() {
            console.log("user login function");
        }
    }
    function getlist() {
        console.log("list of user");
    }
})(Adminuser || (Adminuser = {}));
var data = new userNameSpace.Auth();
data.login();
userNameSpace.getlist();
//# sourceMappingURL=namespace.js.map