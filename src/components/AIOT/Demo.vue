<template>
  <div>
    <div class="form-inline mb-2">
      <label for="pjid" class="mr-2">
        <span class="mr-2"><strong>PJID</strong></span>
        <select class="form-control" v-model="pjid">
          <option disabled selected>請選擇專案代碼</option>
          <option
            v-for="(item, index) in ProjectData"
            :value="item"
            :key="item"
          >
            {{ item }} {{ Pjtext[index] }}
          </option>
        </select>
      </label>
      <label for="stid" class="mr-2">
        <span class="mr-2"><strong>STID</strong></span>
        <input id="stid" class="form-control" type="text" v-model="stid" />
      </label>
      <button class="btn btn-info" @click="getData()">輸入</button>
    </div>
    <div :class="table">
      <table
        class="table table-bordered table-striped bg-white p-0 text-center p-0"
      >
        <thead>
          <tr>
            <th>STID</th>
            <th>STName_TW</th>
            <th>當前</th>
            <th>修改</th>
            <th>參考STID</th>
            <th>SWCH5</th>
            <th>SWCH6</th>
            <th>SWCH7</th>
            <th>SWCH8</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="i in show" :key="i">
            <td v-for="val in i" :key="val">{{ val }}</td>
            <td>
              <select class="form-control" v-model="status">
                <option>0</option>
                <option>1</option>
                <option>2</option>
              </select>
            </td>
            <td>
              <input class="form-control" type="text" v-model="refStid" />
            </td>
            <td>
              <input class="form-control" type="text" v-model="swch5" />
            </td>
            <td>
              <input class="form-control" type="text" v-model="swch6" />
            </td>
            <td>
              <input class="form-control" type="text" v-model="swch7" />
            </td>
            <td>
              <input class="form-control" type="text" v-model="swch8" />
            </td>
          </tr>
        </tbody>
      </table>
      <button class="btn btn-info" @click="sumbit()">確認修改</button>
    </div>
    <div :class="text">
      <strong>查無資料</strong>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import { Decrypt } from "@/API/AES";
export default {
  data() {
    return {
      pjid: "",
      stid: "",
      refStid: null,
      swch5: null,
      swch6: null,
      swch7: null,
      swch8: null,
      status: null,
      table: "d-none",
      text: "d-none",
      show: null,
      url: "http://localhost:3000/api_AIOT",
      ProjectData: JSON.parse(
        Decrypt(localStorage.getItem("AccountInfo"))
      ).ProjectPermissions.split(","),
      Pjtext: JSON.parse(
        Decrypt(localStorage.getItem("AccountInfo"))
      ).ProjectName.split(","),
    };
  },
  methods: {
    getData() {
      if (!this.stid) {
        alert("請輸入STID");
      } else {
        axios({
          method: "GET",
          url: this.url,
          params: {
            pjid: this.pjid,
            stid: this.stid,
          },
        })
          .then((res) => {
            if (res.data.length === 0) {
              this.text = "d-block";
              this.table = "d-none";
            } else {
              this.show = res.data;
              this.table = "d-block";
              this.text = "d-none";
            }
          })
          .catch((err) => alert(err));
      }
    },
    sumbit() {
      if (!this.refStid) {
        alert("請輸入參考STID");
      } else {
        axios({
          method: "POST",
          url: this.url,
          data: {
            stid: this.stid,
            status: this.status,
            refStid: this.filterString(this.refStid),
            swch5: this.filterString(this.swch5),
            swch6: this.filterString(this.swch6),
            swch7: this.filterString(this.swch7),
            swch8: this.filterString(this.swch8),
          },
        })
          .then((res) => {
            console.log(res);
          })
          .catch((err) => {
            console.log(err);
          });
      }
    },
    filterString(val) {
      if (val === null) {
        return val;
      } else {
        return val
          .trim()
          .split(",")
          .filter((el) => el !== "")
          .map((el) => el.trim())
          .join(",");
      }
    },
  },
};
</script>

<style scoped>
.status {
  zoom: 2;
}
table th {
  white-space: nowrap;
}
table td {
  vertical-align: middle;
  padding: 0.3rem;
}
</style>