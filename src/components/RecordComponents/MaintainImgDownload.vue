<template>
  <div>
    <Loading v-show="LoadingVisible" />
    <div v-show="!LoadingVisible">
      <div class="mt-3 mb-3">
        <input type="text" v-model="stid" placeholder="輸入STID" />
        <button class="btn btn-primary" @click="getFile">送出</button>
      </div>
    </div>
    <notifications class="Notification-custom" group="foo" position="center top" />
  </div>
</template>

<script>
import { RecordPhoto } from "@/API/apis";
import Loading from "@/components/Loading";
import vue from "vue";
import axios from "axios";

export default {
  components: {
    Loading
  },
  data() {
    return {
      stid: "",
      LoadingVisible: false
    };
  },
  methods: {
    testNotify(type, title) {
      this.$notify({
        group: "foo",
        title: title,
        type: type,
        duration: 1000,
        speed: 500
      });
    },
    getFile() {
      if (!this.stid) {
        this.testNotify("warn", "STID請勿留白");
        return;
      }
      let config = {
        headers: {
          JSESSIONID: vue.$cookies.get("JSESSIONID")
        }
      };
      let Fileconfig = {
        responseType: "blob",
        headers: {
          JSESSIONID: vue.$cookies.get("JSESSIONID")
        }
      };
      this.$parent.Check();
      this.LoadingVisible = true;
      const GetIIT = axios.get(
        RecordPhoto + "?type=getIIT&stid=" + this.stid,
        config
      );
      const GetFile = axios.get(
        RecordPhoto + "?type=getFile&stid=" + this.stid,
        Fileconfig
      );
      axios
        .all([GetIIT, GetFile])
        .then(
          axios.spread((...res) => {
            var IIT = res[0].data["IIT"];
            var FileURL = window.URL.createObjectURL(new Blob([res[1].data]));
            var FileLink = document.createElement("a");
            FileLink.href = FileURL;
            FileLink.setAttribute("download", IIT + "(" + this.stid + ").zip");
            document.body.appendChild(FileLink);
            FileLink.click();
            this.LoadingVisible = false;
          })
        )
        .catch(err => {
          this.LoadingVisible = false;
          if (String(err).includes("404")) alert("該感測器尚未上傳照片");
          else if (String(err).includes("400")) alert("缺少登入資訊");
          else if (String(err).includes("401")) alert("缺少參數");
          else {
            console.log(err);
            alert("下載失敗，請通知資訊組");
          }
        });
    }
  }
};
</script>

<style></style>
