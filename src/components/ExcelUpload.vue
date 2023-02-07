<template>
  <div>
    <h5 class="text-danger d-flex align-items-center">
      <i class="material-icons mr-2" style="font-size: 45px">warning</i>
      <strong>僅能上傳.xlsx檔案類型，並將欲修改資料放在工作頁第一頁</strong>
      <i class="material-icons" style="font-size: 30px">priority_high</i>
      <i class="material-icons mr-2" style="font-size: 45px">warning</i>
    </h5>
    <label for="file" class="btn btn-info m-0 d-inline-flex align-items-center">
      <i class="material-icons mr-1">upload_file</i>
      <span>選擇檔案</span>
      <input
        id="file"
        type="file"
        @change="upload($event)"
        style="display: none"
      />
    </label>
    <button
      v-if="this.SheetJson.length !== 0"
      class="btn btn-info d-inline-flex"
      @click="postData"
    >
      <i class="material-icons mr-1">upload</i>
      <span>送出</span>
    </button>
    <Loading v-if="loading" />
    <div v-if="this.SheetJson.length !== 0" class="w-100 table-box mt-2">
      <table class="table table-bordered table-striped bg-white p-0">
        <thead>
          <tr>
            <th>#</th>
            <th v-for="h in header" :key="h">{{ h }}</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(row, idx) in SheetJson"
            :key="row"
            @mouseenter="getRow(idx + 1)"
          >
            <td>
              <strong>{{ idx + 1 }}</strong>
            </td>
            <td
              v-for="(column, name, col) in row"
              :key="column + col"
              @mouseenter="getCol(col, 'enter')"
              @mouseleave="getCol(col, 'leave')"
            >
              {{ column }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import * as XLSX from "xlsx/xlsx.mjs";
import Loading from "./Loading.vue";
import axios from "axios";
export default {
  components: { Loading },
  props: {
    userName: {
      type: String,
      require: true,
    },
  },
  data() {
    return {
      file: null,
      SheetJson: [],
      header: [],
      loading: false,
    };
  },
  methods: {
    upload(event) {
      this.file = event.target.files[0];
      const reader = new FileReader();
      if (
        this.file &&
        this.file.type ===
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      ) {
        this.loading = true;
        this.SheetJson = [];
        reader.onload = (e) => {
          try {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, { type: "array" });
            const sheetName = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[sheetName];
            const sheetData = XLSX.utils.sheet_to_json(worksheet).slice(0, 87);
            const filterData = [];
            // const useData = [
            //   "PJid",
            //   "STid",
            //   "STtype",
            //   "STName",
            //   "STName_Tw",
            //   "Lat",
            //   "Lng",
            //   "County",
            //   "Town",
            //   "AreaType",
            //   "Area",
            //   "Desc",
            //   "Alt",
            // ];
            for (const i in sheetData)
              filterData.push({
                PJid: sheetData[i]["PJid"] ? sheetData[i]["PJid"] : "",
                STid: sheetData[i]["STid"] ? sheetData[i]["STid"] : "",
                STtype: sheetData[i]["STtype"] ? sheetData[i]["STtype"] : "",
                STName: sheetData[i]["STName"] ? sheetData[i]["STName"] : "",
                STName_TW: sheetData[i]["STName_TW"]
                  ? sheetData[i]["STName_TW"]
                  : "",
                Lat: sheetData[i]["Lat"] ? sheetData[i]["Lat"] : "",
                Lng: sheetData[i]["Lng"] ? sheetData[i]["Lng"] : "",
                County: sheetData[i]["County"] ? sheetData[i]["County"] : "",
                Town: sheetData[i]["Town"] ? sheetData[i]["Town"] : "",
                AreaType: sheetData[i]["AreaType"]
                  ? sheetData[i]["AreaType"]
                  : "",
                Area: sheetData[i]["Area"] ? sheetData[i]["Area"] : "",
                Desc: sheetData[i]["Desc"] ? sheetData[i]["Desc"] : "",
                Alt: sheetData[i]["Alt"] ? sheetData[i]["Alt"] : "",
              });
            this.SheetJson = [...filterData];
            this.header = Object.keys(this.SheetJson[0]);
            this.loading = false;
          } catch (err) {
            this.loading = false;
            this.SheetJson = [];
            alert(err + ", 請上傳正確的Excel格式");
          }
        };
        reader.readAsArrayBuffer(this.file);
      } else {
        alert("請上傳正確的Excel格式");
      }
    },
    //排
    getRow(row) {
      const tab = document.querySelector("table");
      const tr = tab.getElementsByTagName("tr");
      tr[row].classList.add("row-hover");
    },
    //列
    getCol(col, event) {
      const tab = document.querySelector("table");
      const tr = tab.getElementsByTagName("tr");
      const th = tab.getElementsByTagName("th");
      if (event === "enter") {
        th[col + 1].classList.add("col-hover");
        for (let i = 1; i < tr.length; i++) {
          tr[i].getElementsByTagName("td")[col + 1].classList.add("col-hover");
        }
      }
      if (event === "leave") {
        th[col + 1].classList.remove("col-hover");
        for (let i = 1; i < tr.length; i++) {
          tr[i]
            .getElementsByTagName("td")
            [col + 1].classList.remove("col-hover");
        }
      }
    },
    async postData() {
      const isPost = confirm("確認送出資料嗎?");
      if (isPost) {
        const params = {
          user: this.userName,
          time: new Date(),
          action: "upload",
          data: this.SheetJson,
        };
        const forms = new FormData();
        forms.append("json", JSON.stringify(params));
        axios
          .post("http://192.168.3.71:80/post/dc/Update/iot", forms)
          .then((res) => console.log(res))
          .catch((err) => console.log(err));
      }
    },
  },
};
</script>

<style scoped>
.table-box {
  overflow: scroll;
  max-height: 75vh;
}
td,
th {
  white-space: nowrap;
  padding: 5px;
  text-align: center;
  vertical-align: middle;
  position: relative;
}
thead tr:first-child,
thead tr th:first-child {
  position: sticky;
  top: 0;
  background-color: #fff;
  z-index: 1;
}
thead tr th:first-child {
  left: 0;
  z-index: 1;
}
tbody tr td:first-child {
  background-color: #fff;
  position: sticky;
  left: 0;
  z-index: 2;
}
td:hover {
  cursor: pointer;
}
.col-hover,
.row-hover:hover {
  background-color: #59dca8 !important;
  text-shadow: 0px 0px 1px rgb(0, 0, 0);
}
</style>