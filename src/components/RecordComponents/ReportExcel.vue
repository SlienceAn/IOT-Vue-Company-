<template>
  <div>
    <div class="app form-inline">
      <div class="input-group">
        <div class="input-group-prepend">
          <span class="input-group-text" id="basic-addon1">
            <i class="material-icons">date_range</i>
          </span>
        </div>
        <select class="form-control" v-model="place">
          <option selected disabled>請選擇地區</option>
          <option value="107038">高雄500</option>
          <option value="108023">高雄750</option>
          <option value="110011">雲林</option>
          <option value="108064">彰化</option>
        </select>
      </div>
      <div class="input-group">
        <div class="input-group-prepend">
          <span class="input-group-text" id="basic-addon1">
            <i class="material-icons">date_range</i>
          </span>
        </div>
        <date-picker
          v-model="startTime"
          :config="options"
          style="text-align: center"
          placeholder="請選擇日期"
        />
      </div>
      <div class="input-group">
        <div class="input-group-prepend">
          <span class="input-group-text" id="basic-addon1">
            <i class="material-icons">date_range</i>
          </span>
        </div>
        <date-picker
          v-model="endTime"
          :config="options"
          style="text-align: center"
          placeholder="請選擇日期"
        />
      </div>
      <button class="btn btn-info" @click="submit">搜尋</button>
    </div>
    <div class="data-show">
      <table
        v-show="resData.length !== 0"
        class="table table-striped table-bordered bg-white"
      >
        <thead>
          <tr>
            <th v-for="f in field" :key="f">
              {{ f }}
            </th>
            <th>設備外觀檢查</th>
            <th>設備內檢查清理</th>
            <th>設備周邊遮蔽檢查</th>
            <th>周界50公尺排放源</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, idx) in resData" :key="item">
            <td
              v-for="data in item"
              :key="data"
              style="vertical-align: middle; text-align: center"
            >
              {{ data }}
            </td>
            <td>
              <img style="width: 100px" :src="imgList[idx].East" alt="East" />
            </td>
            <td>
              <img style="width: 100px" :src="imgList[idx].West" alt="West" />
            </td>
            <td>
              <img style="width: 100px" :src="imgList[idx].South" alt="South" />
            </td>
            <td>
              <img style="width: 100px" :src="imgList[idx].North" alt="North" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div>
      <button
        v-show="resData.length !== 0"
        class="btn btn-info"
        @click="postExcel"
        :disabled="downloadStatus"
      >
        {{ btnText }}
      </button>
    </div>
  </div>
</template>
<script>
import vue from "vue";
import axios from "axios";
import moment from "moment";
import { ExcelLink } from "@/API/apis";
import Loading from "@/components/Loading";
export default {
  components: {
    Loading,
  },
  data() {
    return {
      place: "請選擇地區",
      options: {
        format: "YYYY-MM-DD",
        locale: moment.locale("zh-TW"),
      },
      field: [
        "巡檢儀器編號",
        "受檢感測器編號",
        "巡檢日期",
        "開始時間",
        "周圍環境描述",
        "設備本體外部狀況",
        "設備電源接續現況",
        "設備固定檢查",
        "箱體開關及鎖頭檢查",
        "感測器清潔",
        "設備周邊檢查",
        "設備周邊50公尺新增排放源",
        "確認感測器數值是否穩定",
        "維運檢修紀錄",
        "感測器遷移評估",
      ],
      resData: [],
      startTime: "",
      endTime: "",
      btnText: "匯出報表",
      downloadStatus: false,
      arr: [],
      imgList: [],
    };
  },
  methods: {
    submit() {
      if (this.place === this.$options.data().place) {
        alert("請選擇地區");
        return;
      } else if (!this.startTime && !this.endTime) {
        alert("請選擇起始日期");
        return;
      } else {
        axios
          .get(
            `${ExcelLink}?start=${this.startTime}&end=${this.endTime}&place=${this.place}`
          )
          .then((res) => {
            for (const i in res.data) {
              this.resData.push(res.data[i]["result"]);
              this.imgList.push({
                East: `http://www.jsene.com/iotcentral/api/files/${res.data[i].BookID}/east.jpeg`,
                North: `http://www.jsene.com/iotcentral/api/files/${res.data[i].BookID}/north.jpeg`,
                West: `http://www.jsene.com/iotcentral/api/files/${res.data[i].BookID}/west.jpeg`,
                South: `http://www.jsene.com/iotcentral/api/files/${res.data[i].BookID}/south.jpeg`,
              });
            }
          })
          .catch((err) => {
            console.log(err);
          });
      }
    },
    postExcel() {
      this.btnText = "正在匯出報表...";
      this.downloadStatus = true;
      const postData = JSON.parse(JSON.stringify(this.resData));
      for (const i in postData) {
        postData[i]["East"] = this.imgList[i]["East"];
        postData[i]["South"] = this.imgList[i]["South"];
        postData[i]["West"] = this.imgList[i]["West"];
        postData[i]["North"] = this.imgList[i]["North"];
      }
      const params = {
        params: {
          data: postData,
          field: [
            ...this.field,
            "設備外觀檢查",
            "設備內檢查清理",
            "設備周邊遮蔽檢查",
            "周界50公尺排放源",
          ],
        },
      };
      const response = {
        responseType: "blob",
        headers: {
          JSESSIONID: vue.$cookies.get("JSESSIONID"),
        },
      };
      axios
        .post(ExcelLink, params, response)
        .then((res) => {
          if (res.status === 200) {
            let blob = new Blob([res.data], {
              type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8",
            }); // 為blob設定檔案型別，這裡以.xlsx為例
            let url = window.URL.createObjectURL(blob);
            let fileDownload = document.createElement("a");
            fileDownload.href = url;
            fileDownload.download = "巡檢報表.xlsx";
            fileDownload.click();
            window.URL.revokeObjectURL(url);
            this.downloadStatus = false;
            this.btnText = "匯出報表";
          }
        })
        .catch((err) => {
          console.log(err);
        });
    },
  },
};
</script>

<style scoped>
.app {
  gap: 0.5rem;
  display: flex;
}
.data-show {
  margin: 0.5rem 0;
  width: 100%;
  overflow: auto;
}
table {
  width: 100%;
  overflow: hidden;
}
table th {
  padding: 0.5rem;
  white-space: nowrap;
  font-size: 0.9rem;
  text-align: center;
}
table td {
  white-space: nowrap;
}
</style>