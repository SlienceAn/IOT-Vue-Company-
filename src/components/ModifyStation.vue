<template>
  <div>
    <div class="card">
      <div class="card-body">
        <div class="mb-3">
          <label for="prev">原先STid</label>
          <input id="prev" class="form-control" disabled :value="this.stid" />
        </div>
        <div class="mb-3">
          <label for="next">修改STid</label>
          <input id="next" class="form-control" v-model="nextStid" />
        </div>
      </div>
      <div class="card-footer">
        <button class="btn btn-dark" @click="sumbit">送出</button>
      </div>
    </div>
  </div>
</template>

<script>
import vue from "vue"; 
import axios from "axios";
import { RecordChanging } from "@/API/apis.js";
export default {
  props: ["stid"],
  data() {
    return {
      nextStid: "",
    };
  },
  methods: {
    sumbit() {
      if (this.nextStid !== "") {
        axios
          .post(
            RecordChanging,
            { STID: this.stid, ChangeSTID: this.nextStid },
            { headers: { JSESSIONID: vue.$cookies.get("JSESSIONID") } }
          )
          .then((res) => {
            alert("送出成功，請檢查!");
          });
      } else {
        alert("輸入框不得為空")
      }
    },
  },
};
</script>

<style  scoped>
</style>