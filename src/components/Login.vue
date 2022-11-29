<template>
  <div id="app">
    <div id="login">
      <h3 class="text-center pt-5" style="color: #17a2b8; font-size: 35px">
        JS Iot Central 捷思微感資訊中心
      </h3>
      <div class="container">
        <div
          id="login-row"
          class="row justify-content-center align-items-center"
        >
          <div id="login-column" class="col-md-6">
            <div id="login-box" class="col-md-12">
              <form id="login-form" class="form">
                <div class="form-group">
                  <label for="username" class="text-info">帳號</label>
                  <br />
                  <input
                    v-focus
                    type="email"
                    name="username"
                    id="username"
                    class="form-control"
                    v-model="Uaccount"
                    placeholder="請輸入帳號"
                  />
                </div>
                <div class="form-group">
                  <label for="password" class="text-info">密碼</label>
                  <br />
                  <input
                    type="password"
                    name="password"
                    id="password"
                    class="form-control"
                    v-model="Upassword"
                    placeholder="請輸入密碼"
                  />
                </div>
                <div class="form-group">
                  <!-- <label for="remember-me" class="text-info">
                    <span>
                      <input
                        id="remember-me"
                        name="remember-me"
                        type="checkbox"
                        style="zoom:2;vertical-align: bottom;"
                      />
                    </span>
                    <span>記住我</span>
                  </label> -->
                  <button
                    class="btn btn-info"
                    style="margin-top: 10px; left: 85%; position: relative"
                    @click.prevent="postLogin"
                  >
                    登入
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
    <notifications
      style="margin-top: 2rem"
      group="foo"
      position="center top"
    ></notifications>
  </div>
</template>

<script>
import axios from "axios";
import vue from "vue";
import { Login, Check } from "@/API/apis";
import { EnCrypt, Decrypt } from "@/API/AES";
//0=>all
//1=>all
//2=> not force,no platformdata
vue.directive("focus", {
  inserted: function (el) {
    el.focus();
  },
});

export default {
  data() {
    return {
      Uaccount:
        process.env.NODE_ENV === "development" ? "99049" : "",
      Upassword:
        process.env.NODE_ENV === "development" ? "eckitout" : "",
    };
  },
  mounted() {
    // console.log(this.$route.query.from)
    // if (localStorage.getItem("UID") != null && localStorage.getItem("UPW")){
    //   console.log('已登入 重導向')
    //   this.$router.push('/IotIndex');
    // }
    if (
      vue.$cookies.get("JSESSIONID") &&
      vue.$cookies.get("JSESSIONID") != null
    ) {
      // var postform = {
      //   JSESSIONID: vue.$cookies.get("JSESSIONID")
      // };
      let config = { headers: { JSESSIONID: vue.$cookies.get("JSESSIONID") } };
      if (localStorage.getItem("logout") == "T") {
        console.log(123);
        return;
      }
      if (Decrypt(localStorage.getItem("AccountInfo")) == undefined) {
        return;
      }
      axios
        .post(Check, config)
        .then((res) => {
          console.log("已登入 重導向");
          if (this.$route.query.from == "compare") {
            console.log("導向比對網頁");
            window.location = "http://www.jsene.com/par_Com/compare2.aspx";
            return;
          } else {
            if (this.$route.query.from)
              this.$router.push(this.$route.query.from);
            else this.$router.push("/MainPanel");
          }
        })
        .catch((err) => {
          console.log("登入逾時");
        });
    }
  },
  methods: {
    showNotify(type, title) {
      this.$notify({
        group: "foo",
        type: type,
        title: title,
        duration: 1000,
        speed: 1000,
      });
    },
    postLogin() {
      if (!this.Uaccount || !this.Upassword) {
        alert("帳號密碼不得為空!");
        return;
      }
      var sha1 = require("sha1");

      let postform = {
        UID: this.Uaccount,
        UPW: sha1(this.Upassword),
      };
      let config = {
        headers: {
          "Content-Type": "application/json",
        },
      };

      axios
        .post(Login, postform, config)
        .then((res) => {
          if (res.status == 200) {
            localStorage.setItem(
              "AccountInfo",
              EnCrypt(JSON.stringify(res.data[0]))
            );
            localStorage.setItem("UID", this.Uaccount);
            localStorage.setItem("logout", false);
            if (sessionStorage.getItem("AccountInfo")) sessionStorage.clear();
            vue.$cookies.set("JSESSIONID", res["data"][0]["SessionID"], "1y");
            if (this.$route.query.from == "compare") {
              console.log("導向比對網頁");
              window.location = "http://www.jsene.com/par_Com/compare2.aspx";
            } else if (this.$route.query.from)
              this.$router.push(this.$route.query.from);
            else this.$router.push("/MainPanel");
            //this.$router.push("/MainPanel"); this.$route.query.from
          }
        })
        .catch((err) => {
          console.log(err);
          alert("帳號密碼輸入錯誤");
        });
    },
  },
};
</script>
<style scoped>
* {
  font-family: "微軟正黑體";
}
#app {
  background-color: #ddd;
  height: 1000px;
}
.TopLogo {
  position: absolute;
  left: 35%;
  background: #17a2b8;
  font-size: 86px;
  top: -27%;
  padding: 20px 59px;
  border-radius: 50%;
}
#login .container #login-row #login-column #login-box {
  margin-top: 120px;
  max-width: 600px;
  height: 255px;
  border: 1px solid #9c9c9c;
  background-color: #eaeaea;
}
#login .container #login-row #login-column #login-box #login-form {
  padding: 20px;
}
#login
  .container
  #login-row
  #login-column
  #login-box
  #login-form
  #register-link {
  margin-top: -85px;
}
#remeber-me {
  zoom: 20;
}
@font-face {
  font-family: "ALBA";
  src: url("/font/HanyiSentyZhangjizhi.TTF") format("truetype");
}
</style>