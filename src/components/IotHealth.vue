<template>
  <div>
    <form class="form-inline">
      <div class="input-group mb-3 mr-3">
        <div class="input-group-prepend"></div>
        <select v-model="ProjectID" class="form-control" id="inputProjectID">
          <option disabled selected>請選擇專案代碼</option>
          <option
            v-for="(item,index) in ProjectData"
            :value="item"
            v-if="item != '200209'"
          >{{ item }} {{ Pjtext[index] }}</option>
        </select>
      </div>
      <div class="input-group mb-3 mr-3">
        <div class="input-group-prepend">
          <span class="input-group-text" id="basic-addon1">
            <i class="material-icons">date_range</i>
          </span>
        </div>
        <!-- <input
          type="date"
          class="form-control"
          placeholder="Username"
          aria-label="Username"
          aria-describedby="basic-addon1"
        />-->
        <date-picker
          v-model="SelectDate"
          :config="options"
          style="text-align:center"
          placeholder="請選擇月份"
        ></date-picker>
      </div>
      <div class="input-group mb-3 mr-3">
        <input
          class="form-control btn search btn-info"
          id="ValueDateTime"
          type="button"
          value="查詢"
          @click="GetData"
        />
      </div>
      <div class="input-group mb-3 mr-3" v-if="searchView">
        <div class="input-group-prepend">
          <span class="input-group-text" id="basic-addon1">
            <i class="material-icons">search</i>
          </span>
        </div>
        <input
          type="text"
          class="form-control"
          placeholder="感測器編號"
          aria-label="Username"
          aria-describedby="basic-addon1"
          v-model="SearchSTID"
        />
      </div>
    </form>
    <Loading v-show="LoadingVisible" />
    <table class="table table-striped table-bordered" v-show="!LoadingVisible && DataTableShow">
      <thead>
        <tr>
          <th v-for="th in Tableheader">
            {{th}}
            <i
              v-if="th=='STID'||th=='整月健康度'"
              class="material-icons"
              @click="getSort(th)"
            >format_line_spacing</i>
          </th>
        </tr>
      </thead>
      <tbody v-if="searchView">
        <tr v-for="(col,key) in HealthyData">
          <td v-for="(row, index) in col" v-if="index != 'Duration'">
            {{row}}
             <button
              @click="goChart(key)"
              v-if="index=='Healthy'"
              class="btn btn-primary"
              style="float:right"
            >查看圖表</button>
          </td>
        </tr>
      </tbody>
    </table>
    <notifications style="margin-top:2rem;" group="foo" position="center top" />
  </div>
</template>

<script>
import axios from "axios";
import vue from "vue";
import { Decrypt } from "@/API/AES";
import { Healthy } from "@/API/apis";
import moment from "moment";
import Loading from "@/components/Loading";

export default {
  name:'IotHealth',
  components: {
    Loading
  },
  data() {
    return {
      SelectDate: null,
      Tableheader: ["STID", "IIT", "Desc", "總斷線累積時數", "整月健康度"],
      ProjectID: "請選擇專案代碼",
      ProjectData: JSON.parse(
        Decrypt(localStorage.getItem("AccountInfo"))
      ).ProjectPermissions.split(","),
      Pjtext: JSON.parse(
        Decrypt(localStorage.getItem("AccountInfo"))
      ).ProjectName.split(","),
      options: {
        format: "YYYY-MM",
        locale: moment.locale("zh-TW")
      },
      searchView: false,
      isSTIDSort: true,
      isHealthySort: false,
      OrginHealthyData: [],
      HealthyData: [],
      SearchSTID: "",
      DataTableShow: false,
      LoadingVisible: false,
      ShowChart:false
    };
  },
  
  mounted() {
    let logins = JSON.parse(Decrypt(localStorage.getItem("AccountInfo")));
  },
  watch: {
    SearchSTID: {
      handler: function(newVal, oldVal) {
        this.Search(newVal);
      },
      deep: true
    }
  },
  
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
    getSort(header) {
      if (header == "STID") {
        this.HealthyData.sort((a, b) => {
          var val1 = a["STID"];
          var val2 = b["STID"];
          if (this.ProjectID == "107038") val1 = val1.replace("O", "");
          if (this.ProjectID == "107038") val2 = val2.replace("O", "");
          if (this.isSTIDSort) return val2 - val1;
          else return val1 - val2;
        });
        this.isSTIDSort = !this.isSTIDSort;
      } else if (header == "整月健康度") {
        this.HealthyData.sort((a, b) => {
          var val1 = a["Healthy"];
          var val2 = b["Healthy"];
          if (this.isHealthySort) return val2 - val1;
          else return val1 - val2;
        });
        this.isHealthySort = !this.isHealthySort;
      }
    },
    Search(searchSTID) {
      Object.assign(this.HealthyData, this.OrginHealthyData);
      if (this.SearchSTID.length > 0) {
        this.HealthyData = this.HealthyData.filter(item => {
          return item.STID.includes(searchSTID);
        });
      }
    },
    GetData() {
      if (this.ProjectID == "請選擇專案代碼" || !this.ProjectID) {
        this.testNotify("error", "請選擇專案代碼");
        return;
      }
      if (!this.SelectDate) {
        this.testNotify("error", "請選擇月份");
        return;
      }
      let config = {
        headers: {
          JSESSIONID: vue.$cookies.get("JSESSIONID")
        }
      };
      this.LoadingVisible = true;
      this.$parent.Check();
      var url =
        Healthy +
        this.ProjectID +
        "?year=" +
        moment(this.SelectDate).year() +
        "&month=" +
        (moment(this.SelectDate).month() + 1);
      axios
        .get(url, config)
        .then(response => {
          if (response.data && response.data.length > 0) {
            this.HealthyData = response.data;
            this.OrginHealthyData = response.data;
            this.searchView = true;
            this.DataTableShow = true;
          } else {
            this.HealthyData = [];
            this.OrginHealthyData = [];
            this.searchView = false;
            this.DataTableShow = false;
            this.testNotify("error", "查無資料");
          }
          this.LoadingVisible = false;
        })
        .catch(err => {
          this.LoadingVisible = false;
        });
    },
    goChart(key) {
      this.ShowChart=true;
      this.$router.push({
        path: "/HealthChart",
        query: {
          healthData: this.HealthyData[key].STID,
          pjid: this.ProjectID,
          hdate: this.SelectDate
        }
      });
    }
  }
};
</script>

<style scoped>
table {
  background: #fff;
}
</style>