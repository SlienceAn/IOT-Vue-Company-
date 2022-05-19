<template>
  <div>
    <div class="dropdown" id="SelectPj">
      <button
        class="btn btn-secondary dropdown-toggle"
        type="button"
        id="dropdownMenuButton"
        data-toggle="dropdown"
        aria-haspopup="true"
        aria-expanded="false"
      >
        專案ID ( {{ projectcode }} )
      </button>
      <div class="dropdown-menu" aria-labelledby="dropdownMenuButton">
        <div
          class="dropdown-item"
          v-for="(col, index) in Pjid"
          @click="getPid(col)"
          :key="col"
        >
          {{ col }} {{ Pjtext[index] }}
        </div>
      </div>
    </div>
    <Loading v-show="LoadingVisible" />
    <MinorPanel
      v-show="!LoadingVisible"
      ref="minor"
      :offlineData="offlist"
      :sensorCount="sensorCount"
      :ForceUpload="forceupload"
      :ForceDisconnect="forcedisconnect"
      :ProjectCode="projectcode"
      :ShowChild="isShow"
    />
    <Loading v-show="LoadingVisible" />
    <ForcePanel
      v-show="!LoadingVisible && isShow"
      ref="force"
      style="margin-bottom: 1rem"
      :ForceUpload="forceupload"
      :ForceDisconnect="forcedisconnect"
      :AllLost="lostlist"
      :ProjectCode="projectcode"
    />
    <Loading v-show="LoadingVisible" />
    <BottomPanel
      v-show="!LoadingVisible"
      ref="bottom"
      style="margin-bottom: 1rem"
      :offlineData="offlist"
      :equalData="equallist"
      :negativeData="negativelist"
    />
    <input type="file" @change="minify($event)" />
  </div>
</template>
<script>
import MinorPanel from "@/components/MinorPanel";
import ForcePanel from "@/components/ForcePanel";
import BottomPanel from "@/components/BottomPanel";
import Loading from "@/components/Loading";
import axios from "axios";
import vue from "vue";
import { Switchs, offlinePj, Equal, AllLost, negative } from "@/API/apis";
import { Decrypt } from "@/API/AES";
export default {
  components: {
    MinorPanel,
    ForcePanel,
    BottomPanel,
    Loading,
  },
  data() {
    return {
      Pjid: "",
      IndexPjid: "",
      Pjtext: "",
      // getID: localStorage.getItem("UID"),
      // getPW: localStorage.getItem("UPW"),
      login: Decrypt(localStorage.getItem("AccountInfo")),
      config: "",
      isShow: true,
      projectcode: "",
      forceupload: "", //強制上傳資料
      forcedisconnect: "", //強制斷線資料
      lostlist: "", //資料全失
      offlist: "", //仍斷線中資料
      equallist: "", //仍定值中資料
      negativelist: "", //仍零值負值資料
      sensorCount: "", //感測器上線數量資料
      LoadingVisible: true,
      timeout: "",
      pervid: "",
    };
  },
  mounted() {
    if (
      JSON.parse(Decrypt(localStorage.getItem("AccountInfo")))[
        "ModifyPermissions"
      ] == 6
    ) {
      if (
        this.$route.name == "Dashboard" ||
        this.$route.name == "健康度分析" ||
        this.$route.name == "歷史事件查詢"
      ) {
        this.$router.push({ path: "UpdateParams" });
        return;
      }
    }
    if (Decrypt(localStorage.getItem("AccountInfo")) == null)
      this.$router.push({ path: "login", query: { from: this.$route.name } });
    var logins = JSON.parse(this.login);
    let pid = logins.ProjectPermissions.split(",");
    let Pjtext = logins.ProjectName.split(",");
    this.config = { headers: { JSESSIONID: vue.$cookies.get("JSESSIONID") } }; //UID: this.getID, UPW: this.getPW,
    this.Pjid = pid;
    this.Pjtext = logins.ProjectName.split(",");
    this.$parent.$refs.IndexSelectPjid == null
      ? this.getPid(pid[0])
      : this.getPid(this.$parent.$refs.IndexSelectPjid);
  },
  methods: {
    getPid(el, forcerefrsh) {
      if (this.IndexPjid != "" && el == this.IndexPjid && !forcerefrsh) return;
      this.LoadingVisible = true;
      if (
        JSON.parse(this.login).ModifyPermissions != 5 &&
        (el == "107038" || el == "108023")
      ) {
        this.isShow = true;
      } else {
        this.isShow = false;
      }
      console.log(this.prevOption);
      this.projectcode = el;
      const ResofflinePj = axios.get(offlinePj + el, this.config);
      const Resequal = axios.get(Equal + el, this.config);
      const Resswitch = axios.get(Switchs + el, this.config);
      const Reslost = axios.get(AllLost + el, this.config);
      const Renegative = axios.get(negative + el, this.config);
      axios.all([ResofflinePj, Resequal, Resswitch, Reslost, Renegative]).then(
        axios.spread((...res) => {
          this.LoadingVisible = false;
          this.sensorCount = res[0].data.SensorCounter;
          console.log(this.sensorCount);
          this.offlist = res[0].data.Offline;
          this.equallist = res[1].data;
          let allforce = res[2].data;
          this.forceupload = allforce.filter(
            (allforce) => allforce.ForceUpload == true
          );
          this.forcedisconnect = allforce.filter(
            (allforce) => allforce.ForceDisconnect == true
          );
          this.lostlist = res[3].data;
          this.negativelist = res[4].data;
          this.prevOption = el;
        })
      );
      this.IndexPjid = el;
      this.$parent.$refs.IndexSelectPjid = el;
    },
    toggleAxios(url, stid, sw) {
      axios
        .put(
          `${url}?pjid=${this.IndexPjid}&stid=${stid}&switch=${sw}`,
          "",
          this.config
        )
        .then((res) => {
          //this.getForce(this.$parent.IndexPjid);
          this.getPid(this.IndexPjid, true);
        })
        .catch((err) => alert(err));
    },
    RefreshPage(pjid) {
      this.IndexPjid = pjid;
    },
    IndexSelectPjid() {
      return this.IndexPjid;
    },
    minify(event) {
      const file = event.target.files[0];
      console.log(typeof file);
      console.log(Object.values(file));
    },
  },
};
</script>
<style scoped>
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
.dropdown-menu {
  min-width: 1rem !important;
  transform: translate3d(-115px, 8px, 0px);
}
</style>
