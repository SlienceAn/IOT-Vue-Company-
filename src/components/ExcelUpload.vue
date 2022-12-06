<template>
  <div>
    <label for="file" class="btn btn-info m-0">
      選擇檔案
      <input
        id="file"
        type="file"
        @change="upload($event)"
        style="display: none"
      />
    </label>
    <button v-if="isShow" class="btn btn-info" @click="postData">
      確認送出
    </button>
    <div v-if="isShow" class="w-100 table-box mt-2">
      <table class="table table-bordered table-striped bg-white p-0">
        <thead>
          <tr>
            <th>#</th>
            <th v-for="h in header" :key="h">{{ h }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, idx) in SheetJson" :key="row">
            <td>
              <strong>{{ idx + 1 }}</strong>
            </td>
            <td v-for="column in row" :key="column + idx">{{ column }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import * as XLSX from "xlsx/xlsx.mjs";
export default {
  props: {
    userName: {
      type: String,
      require: true,
    },
  },
  data() {
    return {
      SheetJson: [],
      header: [],
      isShow: false,
    };
  },
  methods: {
    upload(event) {
      const file = event.target.files[0];
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = new Uint8Array(e.target.result);
          const workbook = XLSX.read(data, { type: "array" });
          const sheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[sheetName];
          const sheetData = XLSX.utils.sheet_to_json(worksheet).slice(0, 30);
          this.SheetJson = sheetData;
          this.header = Object.keys(this.SheetJson[0]);
          // if (this.header.includes("IIT")) {
          //   alert("Excel欄位含有IIT");
          //   return;
          // }
          //STtype STName STName_TW Lat Lng County Town AreaType Area Desc Alt
          this.isShow = true;
        } catch (err) {
          alert(err + ", 請上傳正確的Excel格式");
        }
      };
      reader.readAsArrayBuffer(file);
    },
    postData() {
      const data = {
        user: this.userName,
        time: new Date(),
        action: "upload",
        data: this.SheetJson,
      };
    },
  },
};
</script>

<style scoped>
.table-box {
  overflow: scroll;
  max-height: 70vh;
}
table {
  overflow: visible;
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
td:hover::after {
  content: "";
  position: absolute;
  width: 10000px;
  height: 100%;
  top: 0;
  left: -5000px;
  outline: 0.75px solid rgb(0, 0, 0);
  z-index: 5;
  background-color: #17a2b8;
  opacity: 0.2;
  pointer-events: none;
}
td:hover::before {
  content: "";
  position: absolute;
  width: 100%;
  height: 5000px;
  top: -1000px;
  left: 0px;
  outline: 0.75px solid rgb(0, 0, 0);
  z-index: 4;
  background-color: #17a2b8;
  opacity: 0.2;
  pointer-events: none;
}
</style>