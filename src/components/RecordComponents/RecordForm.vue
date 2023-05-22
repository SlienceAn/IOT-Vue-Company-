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
        @getRecordOther="MainDataOther"
        :requestData="requestData"
        class="mb-3"
      />
      <MaintainForm
        v-show="page === 3"
        :stid="stid_number"
        :bookID="requestData.BookID"
        ref="MaintainForm"
      />
      <button class="btn btn-dark" v-show="page > 1" @click="page -= 1">
        上一步
      </button>
      <button class="btn btn-dark" v-show="page < 3" @click="page += 1">
        下一步
      </button>
      <button class="btn btn-dark" v-show="page === 3" @click="postRecord">
        傳送
      </button>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import { RecordCheck, RecordInspection, ExcelLink } from "@/API/apis.js";
import BasicInfo from "@/components/RecordComponents/BasicInfo";
import MaintainRecord from "@/components/RecordComponents/MaintainRecord";
import MaintainImg from "@/components/RecordComponents/MaintainImg";
import MaintainForm from "@/components/RecordComponents/MaintainForm";
import vue from "vue";
export default {
  components: {
    BasicInfo,
    MaintainRecord,
    MaintainImg,
    MaintainForm,
  },
  data() {
    return {
      basicdata: "",
      imgsdata: "",
      maindata: "",
      maindataOther: "",
      page: 1,
      stid_number: "",
      requestData: "",
      excelData: "",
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
    MainData(RecordValue) {
      this.maindata = RecordValue;
    },
    MainDataOther(OtherValue) {
      this.maindataOther = OtherValue;
    },
    postRecord() {
      Object.keys(this.maindataOther).map((el) => {
        if (this.maindataOther[el] !== "") {
          this.maindata[el] = this.maindataOther[el];
        }
      });
      if (
        Object.values(this.basicdata).some((el) => el === "") ||
        Object.values(this.basicdata.text).some((el) => el === "")
      ) {
        alert("第一部分尚有欄位未填寫");
        return;
      }
      console.log(this.maindata);
      if (Object.values(this.maindata).some((el) => el === "")) {
        alert("第二部分尚有欄位未填寫");
        return;
      }
      let Formdata = {
        BookID: this.requestData.BookID,
        ...this.basicdata,
        ...this.maindata,
      };
      this.excelData = Formdata;
      this.$refs.MaintainForm.postFrom();
      axios
        .post(RecordInspection, Formdata, {
          headers: { JSESSIONID: vue.$cookies.get("JSESSIONID") },
        })
        .then((res) => {
          console.log(res.data);
        })
        .catch((err) => {
          console.log(err);
        });
    },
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
        this.requestData = res.data[0];
        console.log(res)
        if (res.data[0].ActionType !== "Exist") {
          // alert("此表單已建立過"); 
          // this.$router.push("iotData");
        } else {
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