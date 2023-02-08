<template>
  <div id="app">
    <div class="row" style="margin: 0">
      <div class="sidebar" id="sidebar">
        <div class="logo">
          <a href="#" class="simple-text logo-normal">Jsene 捷思微感資訊中心</a>
        </div>
        <div class="sidebar-wrapper">
          <ul class="list-group">
            <li
              class="list-group-item"
              style="display: flex; padding: 15px 0px 0px 0px"
            >
              <i class="material-icons">account_circle</i>
              <p style="margin-left: 0.5rem">{{ hellowMessage }}</p>
              <p style="margin-left: 1rem">{{ UserNickName }}</p>
              <router-link
                to="/logout"
                style="
                  display: flex;
                  padding: 0px 0px 0px 0px;
                  right: 5%;
                  position: absolute;
                "
                @click.native="logout"
              >
                <i class="material-icons">input</i>
                <span class="tooltiptext">登出</span>
              </router-link>
            </li>
            <li class="list-group-item" v-for="item in routeData">
              <router-link
                :to="item.urls"
                style="display: flex"
                @click.native="CloseSide"
              >
                <i class="material-icons">{{ item.i }}</i>
                <p style="margin-left: 1rem">{{ item.text }}</p>
              </router-link>
            </li>
            <li class="list-group-item">
              <a
                data-toggle="collapse"
                href="#otherTool"
                style="display: flex"
                aria-controls="otherTool"
                v-if="!isChanghua"
              >
                <i class="material-icons">search</i>
                <p style="margin-left: 1rem">其他功能</p>
                <i class="material-icons">keyboard_arrow_down</i>
              </a>
            </li>
            <li
              class="list-group-item collapse"
              id="otherTool"
              v-for="item in routeDataAnotherFeatures"
            >
              <router-link :to="item.urls" style="display: flex">
                <i class="material-icons" style="margin-left: 1rem">{{
                  item.i
                }}</i>
                <p style="margin-left: 0.5rem">{{ item.text }}</p>
              </router-link>
            </li>
            <li class="list-group-item">
              <a
                href="../par_Com/compare2.aspx"
                style="display: flex"
                target="_blank"
                v-if="!isChanghua"
              >
                <i class="material-icons">compare</i>
                <p style="margin-left: 1rem">比對系統(另開新頁)</p>
              </a>
            </li>
            <li class="list-group-item">
              <router-link
                to="/AIOT/Demo"
                style="display: flex"
                @click.native="CloseSide"
              >
                <i class="material-icons">dashboard</i>
                <p style="margin-left: 1rem">Demo</p>
              </router-link>
            </li>
            <div
              class="footer-copyright text-center py-3"
              id="footer-updatetime"
            >
              <label class="label-updatetime"
                >更新時間: {{ lastupdatetime }}</label
              >
              <button
                class="btn btn-info cf updatedetail-button"
                data-toggle="modal"
                data-target="#showUpdate"
                ref="UpdateDetailButton"
              >
                更新詳情
              </button>
            </div>
          </ul>
        </div>
      </div>
      <button
        v-show="showTop"
        id="myBtn"
        title="Go to top"
        @click="scrollToTop(200)"
      >
        Top
      </button>
      <div
        class="modal fade bd-example-modal-lg"
        tabindex="-1"
        role="dialog"
        aria-labelledby="myLargeModalLabel"
        id="showUpdate"
      >
        <div class="modal-dialog modal-lg">
          <div class="modal-content">
            <div class="modal-header">
              <h4 class="modal-title">公告事項</h4>
              <button
                type="button"
                class="close"
                data-dismiss="modal"
                aria-label="Close"
              >
                <i class="material-icons">close</i>
              </button>
            </div>

            <div class="modal-body">
              <div class="container-fluid">
                <div class="row" v-for="col in modalData">
                  <div class="col-sm-12">
                    <label style="color: red">{{ col.Date }}</label>
                    <div class="row" v-for="item in col.NewsContent">
                      <div class="col-12 col-sm-12">
                        <label v-html="item"></label>
                      </div>
                    </div>
                    <br />
                  </div>
                </div>
                <br />
                <br />
                <div class="row">
                  <div class="custom-control custom-checkbox">
                    <input
                      class="custom-control-input"
                      id="disableshowupdate"
                      type="checkbox"
                      @change="ChangeShowUpdate($event)"
                      v-model="DisableShowUpdate"
                      true-value="T"
                    />
                    <label class="custom-control-label" for="disableshowupdate"
                      >我已閱讀，並直到下次更新前不再顯示</label
                    >
                    <button
                      aria-label="Close"
                      class="btn btn-dark"
                      data-dismiss="modal"
                      style="margin-left: 20px"
                      type="button"
                    >
                      關閉
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="main-panel" id="mainPanel">
        <nav
          class="navbar navbar-expand-lg navbar-absolute navbar-trangsparent"
        >
          <div class="container-fluid">
            <div class="navbar-wrapper" style="fontsize: 24px; color: #333">
              <div class="navbar-toggle" style="display: flex">
                <button
                  class="navbar-toggler"
                  type="button"
                  id="activeSide"
                  @click="SideToggle"
                >
                  <i class="material-icons">{{ navIcon }}</i>
                </button>
                <label style="font-weight: 900">{{ routerName }}</label>
              </div>
            </div>
          </div>
        </nav>
        <div class="content">
          <transition name="page" mode="out-in">
            <keep-alive :include="routerKeeps" max="1">
              <router-view />
            </keep-alive>
          </transition>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import axios from "axios";
import vue from "vue";
import { Decrypt } from "@/API/AES";
import { Modal, Check, Logout } from "@/API/apis";
import moment from "moment";
export default {
  data() {
    return {
      rString: "Dashboard",
      navIcon: "dehaze",
      sideActive: false,
      showTop: false,
      modalData: "",
      IndexSelectPjid: null,
      routeData: [
        { urls: "/MainPanel", i: "dashboard", text: "Dashboard" },
        { urls: "/UpdateParams", i: "update", text: "更新參數設定" },
        { urls: "/History", i: "info", text: "歷史事件查詢" },
        { urls: "/IotHealth", i: "assignment", text: "健康度分析" },
      ],
      routeDataAnotherFeatures: [
        { urls: "/MaintainForm", i: "image", text: "上傳巡檢維護照片" },
        { urls: "/MaintainImgDownload", i: "image", text: "下載巡檢維護照片" },
        { urls: "/ReportExcel", i: "image", text: "查詢巡檢表報表" },
        // {
        //   urls: `/ExcelUpload/${
        //     JSON.parse(Decrypt(localStorage.getItem("AccountInfo")))["Name"]
        //   }`,
        //   i: "upload_file",
        //   text: "上傳Excel",
        // },
      ],
      lastupdatetime: null,
      DisableShowUpdate: null,
      hellowMessage: "你好",
      UserNickName: JSON.parse(Decrypt(localStorage.getItem("AccountInfo")))[
        "Name"
      ],
      isChanghua: false,
      routerKeep: [],
      routerKeeps: "",
    };
  },
  beforeCreate() {
    // if (vue.$cookies.get("JSESSIONID") == null) {
    //   console.log("未登入 重導向");
    //   localStorage.clear();
    //   this.$router.push("/login");
    // }
  },
  computed: {
    routerName() {
      return this.$route.name;
    },
    routerPath() {
      return this.$route.path;
    },
  },
  watch: {
    $route(to, from) {
      if (
        (to.path == "/IotHealth" && from.path == "/HealthChart") ||
        (to.path == "/HealthChart" && from.path == "/IotHealth")
      ) {
        this.routerKeeps = "IotHealth";
      } else {
        this.routerKeeps = "";
      }
      this.$route.name == "Dashboard" ||
      this.$route.name == "健康度分析" ||
      this.$route.name == "歷史事件查詢"
        ? (this.showTop = true)
        : (this.showTop = false);
      this.Check();
      if (
        JSON.parse(Decrypt(localStorage.getItem("AccountInfo")))[
          "ModifyPermissions"
        ] == 6 ||
        JSON.parse(Decrypt(localStorage.getItem("AccountInfo")))[
          "ModifyPermissions"
        ] == 7
      ) {
        if (
          this.$route.name == "Dashboard" ||
          this.$route.name == "健康度分析" ||
          this.$route.name == "歷史事件查詢"
        ) {
          this.$router.push({
            path: "UpdateParams",
            query: { from: this.$route.path },
          });
        }
      }
    },
  },

  mounted() {
    this.routerKeeps = "IotHealth";
    this.routerKeep.push("IotHealth");
    if (
      JSON.parse(Decrypt(localStorage.getItem("AccountInfo")))[
        "ModifyPermissions"
      ] == 6 ||
      JSON.parse(Decrypt(localStorage.getItem("AccountInfo")))[
        "ModifyPermissions"
      ] == 7
    ) {
      this.routeData = [
        { urls: "/UpdateParams", i: "update", text: "更新參數設定" },
      ];
      this.isChanghua = true;
      if (
        this.$route.name == "Dashboard" ||
        this.$route.name == "健康度分析" ||
        this.$route.name == "歷史事件查詢"
      ) {
        this.$router.push({ path: "UpdateParams" });
      }
    }
    this.Check();
    this.HellowMessageParse();
    this.$route.name == "Dashboard"
      ? (this.showTop = true)
      : (this.showTop = false);
    let config = {
      headers: {
        JSESSIONID: vue.$cookies.get("JSESSIONID"),
      },
    };
    axios
      .get(Modal, config)
      .then((res) => {
        this.modalData = res.data;
        this.lastupdatetime = moment(this.modalData[0]["Date"]).format(
          "YYYY-MM-DD"
        );
        this.isNeedShowUpdate();
      })
      .catch((err) => console.log(err));
  },
  methods: {
    SideToggle() {
      this.sideActive = !this.sideActive;
      let side = document.getElementById("sidebar");
      let mainpanel = document.getElementById("mainPanel");
      if (this.sideActive == true) {
        this.navIcon = "close";
        side.style.transform = "translate3d(0, 0, 0)";
        mainpanel.style.transform = "translate3d(260px, 0, 0)";
      }
      if (this.sideActive == false) {
        this.navIcon = "dehaze";
        side.style.transform = "translate3d(-260px, 0, 0)";
        mainpanel.style.transform = "translate3d(0, 0, 0)";
      }
    },
    CloseSide() {
      let side = document.getElementById("sidebar");
      let mainpanel = document.getElementById("mainPanel");
      side.style.transform = "translate3d(-260px, 0, 0)";
      mainpanel.style.transform = "translate3d(0, 0, 0)";
      this.navIcon = "dehaze";
      this.sideActive = false;
    },
    scrollToTop(scrollDuration) {
      var scrollStep = -window.scrollY / (scrollDuration / 15),
        scrollInterval = setInterval(function () {
          if (window.scrollY != 0) {
            window.scrollBy(0, scrollStep);
          } else clearInterval(scrollInterval);
        }, 15);
    },
    logout() {
      console.log("logout");
      if (vue.$cookies.get("JSESSIONID")) {
        axios
          .post(Logout)
          .then((res) => {
            this.$router.push("/login");
            localStorage.setItem("logout", "T");
          })
          .catch((err) => {
            this.$router.push("/login");
            localStorage.setItem("logout", "T");
          });
      }
    },
    ChangeShowUpdate(event) {
      if (event.target.checked) {
        localStorage.setItem("DisableShowUpdate", "T");
        localStorage.setItem("LastViewUpdateTime", this.lastupdatetime);
      } else {
        localStorage.setItem("DisableShowUpdate", "F ");
      }
    },
    isNeedShowUpdate() {
      this.DisableShowUpdate = localStorage.getItem("DisableShowUpdate");
      if (this.DisableShowUpdate == "T") {
        if (
          this.lastupdatetime != null &&
          moment(this.lastupdatetime).isAfter(
            localStorage.getItem("LastViewUpdateTime")
          )
        ) {
          this.DisableShowUpdate = "F";
          this.$refs.UpdateDetailButton.click();
        }
      } else {
        this.$refs.UpdateDetailButton.click();
      }
    },
    Check() {
      console.log("登入狀態確認");
      if (
        vue.$cookies.get("JSESSIONID") &&
        localStorage.getItem("AccountInfo")
      ) {
        var postform = {
          JSESSIONID: vue.$cookies.get("JSESSIONID"),
        };
        var config = {
          headers: {
            JSESSIONID: vue.$cookies.get("JSESSIONID"),
            "Content-Type": "application/json",
          },
        };
        axios
          .post(Check, postform, config)
          .then((res) => {
            console.log("已登入");
            return true;
          })
          .catch((err) => {
            console.log("登入逾時 重導向");
            this.$router.push({
              path: "login",
              query: { from: this.$route.path },
            });
            return false;
          });
      } else {
        this.$router.push({ path: "login", query: { plan: this.$route.path } });
      }
    },
    HellowMessageParse() {
      var IndexDate = new Date();
      var NickName = JSON.parse(Decrypt(localStorage.getItem("AccountInfo")))[
        "Name"
      ];
      console.log(NickName);
      if (IndexDate.getHours() <= 6) {
        this.hellowMessage = "晚安  ";
      } else if (IndexDate.getHours() <= 11) {
        this.hellowMessage = "早安  ";
      } else if (IndexDate.getHours() <= 17) {
        this.hellowMessage = "午安  ";
      } else if (IndexDate.getHours() > 17) {
        this.hellowMessage = "晚安  ";
      }
    },
  },
};
</script>
<style  scoped>
* {
  font-family: "微軟正黑體";
}
#app {
  background: #f4f3ef;
}
.material-icons {
  font-family: "Material Icons";
}
nav {
  border-bottom: 1px solid #888;
}
.sidebar {
  max-height: 100%;
  position: relative;
  top: 0;
  bottom: 0;
  width: 260px;
  left: 0;
  background: #fff;
  border-right: 1px solid #ddd;
  transition: all 0.25s cubic-bezier(0.685, 0.0473, 0.346, 1);
}
.logo {
  position: relative;
  padding: 7px 0.7rem;
}
.simple-text {
  text-transform: uppercase;
  padding: 0.5rem 0;
  white-space: nowrap;
  font-size: 1rem;
  color: #66615b;
  text-decoration: none;
  font-weight: 400;
  line-height: 30px;
  overflow: hidden;
}
.label-updatetime {
  text-transform: uppercase;
  padding: 0.5rem 0;
  white-space: nowrap;
  font-size: 1rem;
  color: red;
  text-decoration: none;
  font-weight: 400;
  line-height: 30px;
  font-size: 14px;
}
.updatedetail-button {
  margin-left: 5px;
}
.sidebar-wrapper {
  position: relative;
  height: calc(100vh - 75px);
  overflow: hidden;
  width: 260px;
  padding-bottom: 100px;
}

.main-panel {
  position: relative;
  height: 100%;
  max-height: 100%;
  float: right;
  width: calc(100% - 260px);
  background-color: #f4f3ef;
  transition: all 0.5s cubic-bezier(0.685, 0.0473, 0.346, 1);
  padding: 15px;
}

.main-panel > .navbar {
  margin-bottom: 1rem;
}
.navbar.navbar-transparent {
  background-color: transparent !important;
  box-shadow: none;
  border-bottom: 1px solid #ddd;
}
.navbar.navbar-absolute {
  width: 100%;
  padding: 7px 12px;
}
.off-canvas-sidebar .logo a.logo-normal,
.sidebar .logo a.logo-normal {
  display: block;
  opacity: 1;
  padding: 11px 0 8px;
  -webkit-transform: translate3d(0, 0, 0);
  transform: translate3d(0, 0, 0);
}
.list-group-item {
  padding: 0px;
}
.list-group-item a {
  padding: 15px 0px 0px 35px;
}
.list-group-item a:hover .tooltiptext {
  visibility: visible;
}
.router-link-exact-active {
  background: #f4f3ef;
  color: #444;
}
.tooltiptext {
  visibility: hidden;
  width: 40px;
  background-color: black;
  color: #fff;
  text-align: center;
  border-radius: 6px;
  padding: 5px 0;
  right: 0px;
  top: 25px;
  /* Position the tooltip */
  position: absolute;
  z-index: 1;
}
.tooltip:hover .tooltiptext {
  visibility: visible;
}
#SelectPj {
  display: block;
  position: fixed;
  top: 5px;
  right: 30px;
  z-index: 99;
  font-size: 18px;
  border: none;
  outline: none;
  color: white;
  cursor: pointer;
  padding: 10px;
  border-radius: 4px;
}
#myBtn {
  display: block;
  position: fixed;
  bottom: 20px;
  right: 30px;
  background: #444;
  z-index: 99;
  font-size: 18px;
  border: none;
  outline: none;
  color: white;
  cursor: pointer;
  padding: 15px;
  border-radius: 4px;
}
@media screen and (max-width: 991px) {
  .sidebar {
    position: fixed;
    display: block;
    top: 0;
    height: 100%;
    width: 260px;
    right: auto;
    left: 0;
    visibility: visible;
    overflow-y: visible;
    padding: 0;
    transition: all 0.5s cubic-bezier(0.685, 0.0473, 0.346, 1);
    -webkit-transform: translate3d(-260px, 0, 0);
    transform: translate3d(-260px, 0, 0);
  }
  .main-panel {
    width: 100%;
  }
}
.page-enter-active,
.page-leave-active {
  transition: all 0.3s;
}
.page-enter,
.page-leave-to {
  transform: translateX(10px);
  opacity: 0;
}
@media screen and (min-width: 992px) {
  .sidebar,
  .main-panel {
    transform: translate3d(0, 0, 0) !important;
  }
}
@font-face {
  font-family: "Material Icons";
  src: url("https://fonts.googleapis.com/icon?family=Material+Icons");
}
</style>