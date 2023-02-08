<template>
  <div>
    <div class="form-inline mb-2">
      <!-- <label for="pjid" class="mr-2">
        <span class="mr-2"><strong>PJID</strong></span>
        <input id="pjid" class="form-control" type="text" v-model="pjid" />
      </label> -->
      <label for="stid" class="mr-2">
        <span class="mr-2"><strong>STID</strong></span>
        <input id="stid" class="form-control" type="text" v-model="stid" />
      </label>
      <!-- <select class="form-control mr-2" v-model="status">
        <option value="0">強制上傳</option>
        <option value="1">強制重開</option>
      </select> -->
      <button class="btn btn-info" @click="getData()">輸入</button>
    </div>
    <div v-if="show">
      <table class="table table-bordered table-striped bg-white p-0">
        <thead>
          <tr>
            <th>ProjID</th>
            <th>STID</th>
            <th>STName_TW</th>
            <th>IIT</th>
            <th>actSWOnLine</th>
            <th>不動作</th>
            <th>強制產值</th>
            <th>缺值產值</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="i in show" :key="i">
            <td v-for="val in i" :key="val">{{ val }}</td>
            <td class="text-canter">
              <input type="radio" value="0" class="status" />
            </td>
            <td>
              <input type="radio" value="1" class="status" />
            </td>
            <td>
              <input type="radio" value="2" class="status" />
            </td>
          </tr>
        </tbody>
      </table>
      <button class="btn btn-info">確認修改</button>
    </div>
  </div>
</template>

<script>
import axios from "axios";
export default {
  data() {
    return {
      pjid: "",
      stid: "",
      status: "",
      show: null,
    };
  },
  methods: {
    getData() {
      axios({
        method: "POST",
        url: "http://localhost:3000/api_AIOT",
        data: {
          pjid: this.pjid,
          stid: this.stid,
          status: this.status,
        },
      })
        .then((res) => (this.show = res.data))
        .catch((err) => console.log(err));
    },
  },
};
</script>

<style scoped>
.status {
  zoom: 2;
}
</style>