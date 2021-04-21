<template>
  <div class="card">
    <div class="card-header text-header d-flex justify-content-between">
      <div>感測器維護紀錄表</div>
      <div>{{page}}/3</div>
    </div>
    <div class="card-body">
      <BasicInfo v-show="page===1" @getBasic="BasicData" :requestData="requestData" class="mb-3" />
      <MaintainRecord
        v-show="page===2"
        @getRecord="MainData"
        :requestData="requestData"
        class="mb-3"
      />
      <MaintainImg v-show="page===3" @getImgs="ImgsData" />
      <button class="btn btn-dark" v-show="page>1" @click="page-=1">上一步</button>
      <button class="btn btn-dark" v-show="page<3" @click="page+=1">下一步</button>
      <button class="btn btn-dark" v-show="page===3" @click="postRecord">傳送</button>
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
    MaintainImg
  },
  data() {
    return {
      basicdata: "",
      imgsdata: "",
      maindata: "",
      page: 1,
      stid_number: "",
      requestData: ""
    };
  },
  computed: {
    bookid() {
      return this.requestData.BookID
    }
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
      let Formdata = {};
      Object.assign(Formdata, this.basicdata, this.imgsdata, this.maindata);
      console.log(Formdata)
      let recordData = {
        BookID: this.requestData.BookID,
        InspectionID: Formdata[0],
        Weater: Formdata[7],
        Environmental:
          Formdata.VisualInspection[0].Other ||
          Formdata.VisualInspection[0].Selected,
        Height: parseFloat(Formdata.height), //設備高度?
        Local: Formdata.position,
        Outside:
          Formdata.VisualInspection[1].Other ||
          Formdata.VisualInspection[1].Selected,
        Electricity:
          Formdata.VisualInspection[2].Other ||
          Formdata.VisualInspection[2].Selected,
        FixedCheck: Formdata.PartsCheck,
        LockCheck:
          Formdata.MaintainRecord.BoxSwitchLockCheck_note ||
          Formdata.MaintainRecord.BoxSwitchLockCheck_text,
        Error:
          Formdata.MaintainRecord.Fixedfastener_LostError_note ||
          Formdata.MaintainRecord.Fixedfastener_LostError_text,
        Replacing:
          Formdata.MaintainRecord.Fixedfastener_Change_note ||
          Formdata.MaintainRecord.Fixedfastener_Change_text,
        Clean: Formdata.MaintainRecord.Clean_text,
        PM:
          Formdata.MaintainRecord.InnerStatus_JSPM_note ||
          Formdata.MaintainRecord.InnerStatus_JSPM_text,
        AQNA:
          Formdata.MaintainRecord.InnerStatus_AQNA_note ||
          Formdata.MaintainRecord.InnerStatus_AQNA_text,
        Component:
          Formdata.MaintainRecord.InnerStatus_Fixed_note ||
          Formdata.MaintainRecord.InnerStatus_Fixed_text,
        Line: Formdata.MaintainRecord.InnerStatus_Line_text,
        FanNormal: Formdata.MaintainRecord.WorkCheck,
        PM25: Formdata.MaintainRecord.WorkCheck_text
      };
      // axios
      //   .post(RecordInspection, recordData, {
      //     headers: {
      //       JSESSIONID: vue.$cookies.get("JSESSIONID")
      //     }
      //   })
      //   .then(res => {
      //     console.log(res.data);
      //   })
      //   .catch(error => {
      //     console.error(error);
      //   });
    }
  },
  async created() {
    this.stid_number = this.$route.query.stid;
    await axios
      .post(
        RecordCheck,
        {
          STID: this.stid_number
        },
        {
          headers: {
            JSESSIONID: vue.$cookies.get("JSESSIONID")
          }
        }
      )
      .then(res => {
        if (res.data[0].ActionType !== "Exist") {
          alert("此表單已建立過");
          this.$router.push("iotData");
        } else {
          this.requestData = res.data[0];
        }
      });
  }
};
</script>

<style scoped>
.text-header {
  font-weight: bolder;
  font-size: 1.5rem;
}
</style>