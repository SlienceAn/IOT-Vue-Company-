<template>
  <div>
    <form class="form-inline">
      <div class="input-group mb-3 mr-3">
        <div class="input-group-prepend">
          <select v-model="ProjectID" class="form-control">
            <option disabled selected>請選擇專案代碼</option>
            <option
              v-for="(item,index) in ProjectData"
              :value="item"
              v-if="item != '200209'"
            >{{ item }} {{ Pjtext[index] }}</option>
          </select>
        </div>
      </div>

      <div class="input-group mb-3 mr-2">
        <div class="input-group-prepend">
          <select v-model="EventType" class="form-control">
            <option disabled selected>請選擇事件分類</option>
            <option value="offline">斷線</option>
            <option value="equal">定值</option>
            <option value="negative">零值(負值)</option>
          </select>
        </div>
      </div>

      <div class="input-group mb-3 mr-3">
        <div class="input-group-prepend">
          <span class="input-group-text" id="basic-addon1">
            <i class="material-icons">date_range</i>
          </span>
        </div>
        <date-picker
          v-model="SelectDateStart"
          :config="options"
          style="text-align:center"
          placeholder="請選擇事件開始區間"
        ></date-picker>
      </div>

      <div class="input-group mb-3 mr-3">
        <div class="input-group-prepend">
          <span class="input-group-text" id="basic-addon1">
            <i class="material-icons">date_range</i>
          </span>
        </div>
        <date-picker
          v-model="SelectDateEnd"
          :config="options"
          style="text-align:center"
          placeholder="請選擇事件開始區間"
        ></date-picker>
      </div>
      <div class="input-group mb-3 mr-3">
        <input
          style="width:300px"
          v-model="SearchSTID"
          class="form-control"
          id="ValueDateTime"
          type="text"
          placeholder="感測器編號，多站請用逗點間隔(選填)"
        />
      </div>

      <div class="input-group mb-3 mr-3">
        <input
        style="width:60px;margin-right:5px"
          class="form-control btn search btn-info"
          id="Search"
          type="button"
          value="查詢"
          @click="GetHistory"
        />
        <download-excel 
        v-if="DataTableShow"
        style="width:90px;margin-left :5px"
        class="form-control btn btn-success"
        id="Export"
        type="button"
        :data = HistoryData
        :fields = JsonField
        :worksheet = WorkSheetName
        :name = DownloadFileName
        >匯出資料</download-excel>
      </div>
    </form>
    <Loading v-show="LoadingVisible" />
    <table class="table table-striped table-bordered" v-show="!LoadingVisible && DataTableShow">
      <thead>
        <tr>
          <th v-for="th in header">
            {{th}}
            <i
              v-if="th=='STID' || th=='開始時間' || th=='結束時間' || th=='持續時間'"
              class="material-icons"
              @click="Sort(th)"
            >format_line_spacing</i>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(col,index) in HistoryData">
          <td>{{index+1}}</td>
          <td v-for="(row,index) in col" v-if="index != 'Duration'">{{row}}</td>
        </tr>
      </tbody>
    </table>
    <notifications
      class="Notification-custom"
      group="foo"
      position="center top"
    />
  </div>
</template>

<script>
import axios from "axios";
import vue from "vue";
import { Decrypt } from "@/API/AES";
import { History } from "@/API/apis";
import moment from "moment";
import Loading from "@/components/Loading";

export default {
  components: {
    Loading
  },
  data() {
    return {
      SelectDateStart: null,
      SelectDateEnd: null,
      SearchSTID: null,
      header: ["#", "STID", "IIT", "Desc", "開始時間", "結束時間", "持續時間"],
      ProjectID: "請選擇專案代碼",
      EventType: "請選擇事件分類",
      ProjectData: JSON.parse(
        Decrypt(localStorage.getItem("AccountInfo"))
      ).ProjectPermissions.split(","),
      Pjtext: JSON.parse(
        Decrypt(localStorage.getItem("AccountInfo"))
      ).ProjectName.split(","),
      options: {
        format: "YYYY-MM-DD HH:mm",
        locale: moment.locale("zh-TW")
      },
      HistoryData: [],
      OrginHistoryData: [],
      DownloadJsonField: {},
      DownloadFileName: "NaN",
      WorkSheetName: "worksheet1",
      DataTableShow: false,
      LoadingVisible: false,
      isSTIDSort: true,
      isStartDateSort: false,
      isEndDateSort: false,
      isDurationSort: false,
    };
  },
  mounted() {},
  methods: {
    testNotify(type, title) {
      this.$notify({
        group: "foo",
        title: title,
        type: type,
        duration: 1000,
        speed: 1000
      });
    },
    GetHistory() {
      var url = "";
      if (this.ProjectID == "請選擇專案代碼" || !this.ProjectID) {
        this.testNotify("error", "請選擇專案代碼");
        return;
      }
      if (this.EventType == "請選擇事件分類" || !this.EventType) {
        this.testNotify("error", "請選擇事件分類");
        return;
      }
      if (!this.SelectDateStart) {
        this.testNotify("error", "請選擇時間");
        return;
      }
      if (!this.SelectDateEnd) {
        this.testNotify("error", "請選擇時間");
        return;
      }
      if (this.SearchSTID){
        var STIDArray = this.SearchSTID.split(",")
        for(var STID of STIDArray){
          var WarringStr = this.STIDCheck(STID)
          if (WarringStr){
            this.testNotify("warn", `${this.ProjectID}的STID必須是${WarringStr}開頭`);
            return;
          }
        }
      }
      switch (this.EventType) {
        case "offline":
          this.header = [
            "#",
            "STID",
            "IIT",
            "Desc",
            "開始時間",
            "結束時間",
            "持續時間"
          ];
          this.JsonField = {
            'STID': 'STID',
            'IIT': 'IIT',
            'Desc': 'Desc',
            '開始時間': 'StartDateTime',
            '結束時間': 'EndDateTime',
            '持續時間': 'Duration_Date'
          }
          this.DownloadFileName = moment().format('YYYYMMDD') + "_" + this.ProjectID + "_斷線資料(" + moment(this.SelectDateStart).format('YYYY-MM-DD HHmm') + " " + moment(this.SelectDateEnd).format('YYYY-MM-DD HHmm') + ")" 
          break;
        case "equal":
          this.header = [
            "#",
            "STID",
            "IIT",
            "Desc",
            "定值測項",
            "開始時間",
            "結束時間",
            "持續時間"
          ];
          this.JsonField = {
            'STID': 'STID',
            'IIT': 'IIT',
            'Desc': 'Desc',
            "定值測項": 'Type',
            '開始時間': 'StartDateTime',
            '結束時間': 'EndDateTime',
            '持續時間': 'Duration_Date'
          }
          this.DownloadFileName = moment().format('YYYYMMDD') + "_" + this.ProjectID + "_定值資料(" + moment(this.SelectDateStart).format('YYYY-MM-DD HHmm') + " " + moment(this.SelectDateEnd).format('YYYY-MM-DD HHmm') + ")" 
          break;
        case "negative":
          this.header = [
            "#",
            "STID",
            "IIT",
            "Desc",
            "零值(負值)測項",
            "期間平均測值",
            "開始時間",
            "結束時間",
            "持續時間"
          ];
          this.JsonField = {
            'STID': 'STID',
            'IIT': 'IIT',
            'Desc': 'Desc',
            "零值(負值)測項": 'Type',
            "期間平均測值": 'AvgValue',
            '開始時間': 'StartDateTime',
            '結束時間': 'EndDateTime',
            '持續時間': 'Duration_Date'
          }          
          this.DownloadFileName = moment().format('YYYYMMDD') + "_" + this.ProjectID + "_零值(負值)資料(" + moment(this.SelectDateStart).format('YYYY-MM-DD HHmm') + " " + moment(this.SelectDateEnd).format('YYYY-MM-DD HHmm') + ")" 
          break;
      }
      let config = {
        headers: {
          // UID: localStorage.getItem("UID"),
          // UPW: localStorage.getItem("UPW")
          JSESSIONID: vue.$cookies.get("JSESSIONID")
        }
      };
      this.$parent.Check();
      this.LoadingVisible = true;
      
      url = History + this.EventType + "/" + this.ProjectID + "?";
      url += this.SearchSTID ? "stid=" + this.SearchSTID + "&" : "";
      url += "date=" + this.SelectDateStart + "~" + this.SelectDateEnd;
      axios
        .get(encodeURI(url), config)
        .then(response => {
          if (response.data && response.data.length > 0) {
            this.LoadingVisible = false;
            this.DataTableShow = true;
            this.HistoryData = response.data;
            this.OrginHistoryData = response.data;
          } else {
            this.LoadingVisible = false;
            this.DataTableShow = false;
            this.HistoryData = [];
            this.OrginHistoryData = [];
            this.testNotify("error", "查無資料");
          }
        })
        .catch(err => {
          console.log(err);
          this.DataTableShow = false;
          this.LoadingVisible = false;
        });
    },
    Sort(header) {
      if (header == "STID") {
        this.HistoryData.sort((a, b) => {
          var val1 = a["STID"];
          var val2 = b["STID"];
          if (this.ProjectID == "107038") val1 = val1.replace("O", "");
          if (this.ProjectID == "107038") val2 = val2.replace("O", "");
          if (this.isSTIDSort) return val2 - val1;
          else return val1 - val2;
        });
        this.isSTIDSort = !this.isSTIDSort;
      } else if (header == "開始時間") {
        this.HistoryData.sort((a, b) => {
          var val1 = moment(a["StartDateTime"]).unix();
          var val2 = moment(b["StartDateTime"]).unix();
          if (this.isStartDateSort) return val2 - val1;
          else return val1 - val2;
        });
        this.isStartDateSort = !this.isStartDateSort;
      } else if (header == "結束時間") {
        this.HistoryData.sort((a, b) => {
          var val1 = moment(a["EndDateTime"]).unix();
          var val2 = moment(b["EndDateTime"]).unix();
          if (this.isEndDateSort) return val2 - val1;
          else return val1 - val2;
        });
        this.isEndDateSort = !this.isEndDateSort;
      } else if (header == "持續時間") {
        this.HistoryData.sort((a, b) => {
          var val1 = a["Duration"];
          var val2 = b["Duration"];
          if (this.isDurationSort) return val2 - val1;
          else return val1 - val2;
        });
        this.isDurationSort = !this.isDurationSort;
      }
    },
    STIDCheck(STID){
      let str;
      let patt;
      let warn;
      switch (this.ProjectID) {
        case "108023":
          patt = /^800/;
          warn = "800";
          str = patt.test(STID);
          break;
        case "108055":
          patt = /^207/;
          warn = "207";
          str = patt.test(STID);
          break;
        case "108064":
          patt = /^500/;
          warn = "500";
          str = patt.test(STID);
          break;
        case "108072":
          patt = /^600/;
          warn = "600";
          str = patt.test(STID);
          break;
        case "107038":
          patt = /^O30/;
          warn = "O30";
          str = patt.test(STID);
          break;
      }
      if (!str) return warn;
      else return;
    }
  }
};
</script>
<style> 
.vue-notification{ 
  font-size:20px;
} 
</style> 
<style scoped>
.Notification-custom {
  margin-top: 2rem;
  position: fixed;
}
table {
  background: #fff;
}
</style>