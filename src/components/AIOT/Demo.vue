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
      <table class="table table-bordered table-striped bg-white p-0">
        <thead>
          <tr>
            <th>PJID</th>
            <th>STID</th>
            <th>STName_TW</th>
            <th>IIT</th>
            <th>actSWOnLine</th>
            <th>修改</th>
            <th>參考STID</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="i in show" :key="i">
            <td v-for="val in i" :key="val">{{ val }}</td>
            <td>
              <select class="form-control" v-model="status">
                <option value="0">Switch disabled</option>
                <option value="1">Switch Enabled (強制產值)</option>
                <option value="2">Switch Enabled while lacking</option>
              </select>
            </td>
            <td>
              <input class="form-control" type="text" v-model="refStid" />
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
      refStid: "",
      status: "",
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
            refStid: this.refStid,
            status: this.status,
          },
        })
          .then((res) => console.log(res))
          .catch((err) => alert(err));
      }
    },
  },
};
</script>

<style scoped>
.status {
  zoom: 2;
}
</style>