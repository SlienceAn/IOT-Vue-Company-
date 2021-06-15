<template>
  <div class="card">
    <div class="card-header text-header d-flex justify-content-between">
      <div>感測器維護紀錄表</div>
      <div>{{ page }}/3</div>
    </div>
    <div class="card-body">
      <BasicInfo
        v-show="page === 1"
        @getBasic="BasicData"
        :requestData="requestData"
        class="mb-3"
      />
      <MaintainRecord
        v-show="page === 2"
        @getRecord="MainData"
        :requestData="requestData"
        class="mb-3"
      />
      <MaintainImg v-show="page === 3" @getImgs="ImgsData" />
      <button class="btn btn-dark" v-show="page > 1" @click="page -= 1">
        上一步
      </button>
      <button class="btn btn-dark" v-show="page < 3" @click="page += 1">
        下一步
      </button>
      <button class="btn btn-dark" v-show="page === 3" @click="postRecord">
        傳送
      </button>
      <!-- <download-excel
        class="btn btn-dark"
        v-show="page === 3"
        :data="[maindata]"
      >
        產生Excel(測試)
      </download-excel> -->
    </div>
  </div>
</template>

<script>
import axios from "axios";
import { RecordCheck, RecordInspection } from "@/API/apis.js";
import BasicInfo from "@/components/RecordComponents/BasicInfo";
import MaintainRecord from "@/components/RecordComponents/MaintainRecord";
import MaintainImg from "@/components/RecordComponents/MaintainImg";
import vue from "vue";
export default {
  components: {
    BasicInfo,
    MaintainRecord,
    MaintainImg,
  },
  data() {
    return {
      basicdata: "",
      imgsdata: "",
      maindata: "",
      page: 1,
      stid_number: "",
      requestData: "",
    };
  },
  computed: {
    bookid() {
      return this.requestData.BookID;
    },
  },
  methods: {
    BasicData(BasicValue) {
      this.basicdata = BasicValue;
    },
    ImgsData(ImgsValue) {
      this.imgsdata = ImgsValue;
    },
    MainData(RecordValue) {
      this.maindata = RecordValue;
    },
    postRecord() {
      let Formdata = {
        BookID: this.requestData.BookID,
        ...this.basicdata,
        ...this.imgsdata,
        ...this.maindata,
      };
      axios
        .post("http://localhost:3000/api_v2/record/Inspection", Formdata, {
          headers: { JSESSIONID: vue.$cookies.get("JSESSIONID") },
        })
        .then((res) => {
          console.log(res.data);
        })
        .catch((err) => {
          console.log(err);
        });
    },
    getExcel() {},
  },
  async created() {
    this.stid_number = this.$route.query.stid;
    await axios
      .post(
        RecordCheck,
        {
          STID: this.stid_number,
        },
        {
          headers: {
            JSESSIONID: vue.$cookies.get("JSESSIONID"),
          },
        }
      )
      .then((res) => {
        if (res.data[0].ActionType !== "Exist") {
          alert("此表單已建立過");
          this.$router.push("iotData");
        } else {
          this.requestData = res.data[0];
        }
      });
  },
};
</script>

<style scoped>
.text-header {
  font-weight: bolder;
  font-size: 1.5rem;
}
</style>