<template>
  <!--------------------------------------->
  <div class="row">
    <div class="col-lg-4 col-md-12" style="margin-bottom:1rem;">
      <div class="card">
        <div class="card-header card-header-warning bg-primary">
          <h4 style="color:#fff">強制上傳中({{ForceUpload.length}})</h4>
        </div>
        <div class="card-body table-responsive">
          <table class="table table-hover" id="forceuploadtable">
            <thead>
              <th v-for="col in header">{{col}}</th>
            </thead>
            <tbody>
              <tr v-if="ForceUpload.length==0">
                <td>無</td>
              </tr>
              <tr v-for="col in ForceUpload">
                <td>{{col.STid}}</td>
                <td>{{col.IIT}}</td>
                <td>{{col.Desc}}</td>
                <td>
                  <div class="toggleWrapper">
                    <input
                      checked
                      class="mobileToggle"
                      type="checkbox"
                      :id="col.STid"
                      @change="toggleClose(col.STid,'upload', $event)"
                    />
                    <!-- <label :for="col.STid" @click="toggleClose(col.STid,'upload')"></label> -->
                    <label :for="col.STid"></label>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
    <!--------------------------------------------->
    <div class="col-lg-4 col-md-12" style="margin-bottom:1rem;">
      <div class="card">
        <div class="card-header card-header-warning bg-primary">
          <h4 style="color:#fff">強制斷線中({{ForceDisconnect.length}})</h4>
        </div>
        <div class="card-body table-responsive">
          <table class="table table-hover" id="forceuploadtable">
            <thead>
              <th v-for="col in header">{{col}}</th>
            </thead>
            <tbody>
              <tr v-if="ForceDisconnect.length==0">
                <td>無</td>
              </tr>
              <tr v-for="col in ForceDisconnect">
                <td>{{col.STid}}</td>
                <td>{{col.IIT}}</td>
                <td>{{col.Desc}}</td>
                <td>
                  <div class="toggleWrapper">
                    <input
                      checked
                      class="mobileToggle"
                      type="checkbox"
                      :id="col.STid"
                      @change="toggleClose(col.STid,'disconnect', $event)"
                    />
                    <!-- <label :for="col.STid" @click="toggleClose(col.STid,'disconnect')"></label> -->
                    <label :for="col.STid"></label>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
    <!----------------------------->
    <div class="col-lg-4 col-md-12">
      <div class="card">
        <div class="card-header card-header-warning bg-primary">
          <h4 style="color:#fff">資料全失({{AllLost.length}})</h4>
        </div>
        <div class="card-body table-responsive">
          <table class="table table-hover" id="forceuploadtable">
            <thead>
              <th v-for="col in lost">{{col}}</th>
            </thead>
            <tbody>
              <tr v-if="AllLost.length==0">
                <td>無</td>
              </tr>
              <tr v-for="col in AllLost">
                <td>{{col.STID}}</td>
                <td>{{col.IIT}}</td>
                <td>{{col.IOTID}}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { switchUpload, switchDisc } from "@/API/apis";
import axios from "axios";
export default {
  props: ["ForceUpload", "ForceDisconnect", "AllLost", "ProjectCode"],
  data() {
    return {
      header: ["STID", "IIT", "Desc", "快速開關"],
      lost: ["STID", "IIT", "Desc"],
      SecondPanel: ["強制上傳中", "強制斷線中", "資料全失"],
      Equallist: ""
    };
  },
  methods: {
    //觸發開關事件
    toggleClose(el, eltype, event) {
      //alert("功能作業中");
      //event.target.checked = true
      let urls;
      let SwitchName = "";
      switch (eltype) {
        case "upload":
          urls = switchUpload;
          SwitchName = "強制上傳";
          break;
        case "disconnect":
          urls = switchDisc;
          SwitchName = "強制斷線";
          break;
      }
      let isSure = confirm(`確認要強制關閉 ${el} 的 ` + SwitchName + `?`);
      if (isSure) {
        let UID = prompt("請再次輸入帳號");
        if (UID == null){
          event.target.checked = true;
          return;
        }
        let getUID = localStorage.getItem("UID");
        if (UID === getUID) this.$parent.toggleAxios(urls, el, 0)//this.$parent.$refs.toggleAxios(urls, el, 0);
        else {
          alert("錯誤");
          return;
        }
      } else event.target.checked = true;
    },
    //開關傳值事件
    // toggleAxios(url, stid) {
    //   let config = {
    //     headers: {
    //       // UID: localStorage.getItem("UID"),
    //       // UPW: localStorage.getItem("UPW"),
    //       JSESSIONID: vue.$cookies.get("JSESSIONID")
    //     }
    //   };
    //   axios
    //     .put(
    //       `${url}?pjid=${this.$parent.IndexPjid}&stid=${stid}&switch=0`,
    //       "",
    //       config
    //     )
    //     .then(res => {
    //       //this.getForce(this.$parent.IndexPjid);
    //       this.$parent.$refs.getPid(this.$parent.IndexPjid)
    //     })
    //     .catch(err => alert(err));
    // }
  }
};
</script>

<style scoped>
.table th {
  border-top: none;
}
.toggleWrapper {
  width: 55px;
  margin-top: 5px;
}
.toggleWrapper input.mobileToggle {
  opacity: 0;
  position: absolute;
}
.inactiveMixin {
  content: "";
  position: absolute;
  display: block;
}
.beforeAnimation {
  transition: 0.2s cubic-bezier(0.24, 0, 0.5, 1);
}
.afterAnimation {
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.1), 0 4px 0px 0 rgba(0, 0, 0, 0.04),
    0 4px 9px rgba(0, 0, 0, 0.13), 0 3px 3px rgba(0, 0, 0, 0.05);
  transition: 0.35s cubic-bezier(0.54, 1.6, 0.5, 1);
}
.toggleWrapper {
  width: 55px;
  margin-top: 5px;
}
.toggleWrapper input.mobileToggle {
  opacity: 0;
  position: absolute;
}
.toggleWrapper input.mobileToggle + label {
  position: relative;
  display: inline-block;
  user-select: none;
  transition: 0.4s ease;
  height: 30px;
  width: 50px;
  border: 1px solid #e4e4e4;
  border-radius: 60px;
}
.toggleWrapper input.mobileToggle + label:before {
  content: "";
  position: absolute;
  display: block;
  transition: 0.2s cubic-bezier(0.24, 0, 0.5, 1);
  height: 30px;
  width: 51px;
  top: 0;
  left: 0;
  border-radius: 30px;
}
.toggleWrapper input.mobileToggle + label:after {
  content: "";
  position: absolute;
  display: block;
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.1), 0 4px 0px 0 rgba(0, 0, 0, 0.04),
    0 4px 9px rgba(0, 0, 0, 0.13), 0 3px 3px rgba(0, 0, 0, 0.05);
  transition: 0.35s cubic-bezier(0.54, 1.6, 0.5, 1);
  background: #f5f5f5;
  height: 28px;
  width: 28px;
  top: 1px;
  left: 0px;
  border-radius: 60px;
}
.toggleWrapper input.mobileToggle:checked + label:before {
  background: #2ecc71;
  transition: width 0.2s cubic-bezier(0, 0, 0, 0.1);
}
.toggleWrapper input.mobileToggle:checked + label:after {
  left: 24px;
}
#myBtn {
  display: block;
  position: fixed;
  bottom: 20px;
  right: 30px;
  z-index: 99;
  font-size: 18px;
  border: none;
  outline: none;
  background-color: red;
  color: white;
  cursor: pointer;
  padding: 15px;
  border-radius: 4px;
}
</style>