<template>
  <div class="row">
    <div
      v-if="item.pre"
      class="col-lg-3 col-md-6 col-sm-6"
      v-for="item in Title"
      style="margin-bottom:1rem;"
      
    >
      <div class="card card-stats">
        <div class="card-body">
          <div class="row">
            <div class="col-5 col-md-4">
              <div class="icon-big text-center icon-warning">
                <i class="material-icons" :style="item.iconstyle">{{item.tIcon}}</i>
              </div>
            </div>
            <div class="col-7 col-md-8">
              <div class="numbers">
                <p class="card-category">{{item.tText}}</p>
                <p class="card-title">{{item.tData}}</p>
              </div>
            </div>
          </div>
        </div>
        <div class="card-footer" @click="toggleActive($event)">
          <div class="status" :id="item.id">
            <i class="material-icons">{{item.tFicon}}</i>
            {{item.tFooter}}
            <p style="display:none">{{sensorCount}}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import {
  OffLine,
  Switchs,
  offlinePj,
  switchUpload,
  switchDisc
} from "@/API/apis";
import axios from "axios";
import MainPanel from "@/components/MainPanel";
export default {
  props: ["sensorCount", "ForceUpload", "ForceDisconnect", "ShowChild","offlineData"],
  data() {
    return {
      Title: [
        {
          tIcon: "info",
          id: "online",
          tText: "感測器上線狀態",
          tData: "",
          tFicon: "cached",
          tFooter: "",
          pre: true,
          iconstyle: {
            fontSize: "50px",
            color: "cornflowerblue"
          }
        },
        {
          tIcon: "offline_bolt",
          id: "Fupload",
          tText: "強制上傳",
          tData: "",
          tFicon: "power_settings_new",
          tFooter: "快速開啟強制上傳",
          pre: false,
          iconstyle: {
            fontSize: "50px",
            color: "red"
          }
        },
        {
          tIcon: "offline_bolt",
          id: "Fdisconnect",
          tText: "強制斷線",
          tData: "",
          tFicon: "power_settings_new",
          tFooter: "快速開啟強制斷線",
          pre: false,
          iconstyle: {
            fontSize: "50px",
            color: "red"
          }
        },
        {
          tIcon: "work_outline",
          id: "Newwork",
          tText: "新功能作業中",
          tData: "0",
          tFicon: "work_outline",
          tFooter: "新功能作業中",
          pre: false,
          iconstyle: {
            fontSize: "50px",
            color: "red"
          }
        }
      ]
    };
  },
  mounted(){
     if (this.ShowChild) {
      this.Title[1].pre = true;
      this.Title[2].pre = true;
      this.Title[3].pre = true;
    }
  },
  updated() {
    if (!this.ShowChild) {
      this.Title[1].pre = false;
      this.Title[2].pre = false;
      this.Title[3].pre = false;
    } else  {
      this.Title[1].pre = true;
      this.Title[2].pre = true;
      this.Title[3].pre = true;
    }
    this.Title[0].tData = `${this.sensorCount-this.offlineData.length}/${this.sensorCount}`;
    this.Title[1].tData = this.ForceUpload.length;
    this.Title[2].tData = this.ForceDisconnect.length;
  },
  methods: {
    toggleActive(el) {
      let eltype = "";
      let SwitchName = "";
      switch (el.target.id) {
        case "Fupload":
          eltype = switchUpload;
          SwitchName = "強制上傳";
          break;
        case "Fdisconnect":
          eltype = switchDisc;
          SwitchName = "強制斷線";
          break;
        default:
          return;
      }

      let name = prompt("請輸入要開啟" + SwitchName + "的STID");
      if (name == null) {
        return;
      } else if (name.trim().length == 0) {
        alert("STID請勿空白");
        return;
      }
      let isSure = confirm(`確定要開啟${name}的` + SwitchName);
      if (isSure) {
        let UID = prompt("請再次輸入帳號");
        let getUID = localStorage.getItem("UID");
        if (UID === getUID) {
          // this.toggleAxios(eltype, name, 1);
          this.$parent.toggleAxios(eltype, name, 1)
          // this.$parent.$refs.toggleAxios(eltype, name, 1)
        } else {
          alert("錯誤");
          return;
        }
      } else return;
    },
    toggleAxios(url, stid, switchs) {
      let config = {
        headers: {
          // UID: localStorage.getItem("UID"),
          // UPW: localStorage.getItem("UPW")
          JSESSIONID: vue.$cookies.get("JSESSIONID")
        }
      };
      axios
        .put(
          `${url}?pjid=${this.$parent.IndexPjid}&stid=${stid}&switch=${switchs}`,
          "",
          config
        )
        .then(res => {
          this.getMinor(this.$parent.IndexPjid);
          this.$parent.$refs.force.getForce(this.$parent.IndexPjid);
        })
        .catch(err => alert(err));
    }
  }
};
</script>

<style scoped>
.card-stats .card-body .numbers {
  text-align: right;
  font-size: 2em;
}
.card-stats .card-body .numbers p {
  margin-bottom: 0;
}
.card-stats .card-body .numbers .card-category {
  color: #9a9a9a;
  font-size: 16px;
  line-height: 1.4em;
}
</style>