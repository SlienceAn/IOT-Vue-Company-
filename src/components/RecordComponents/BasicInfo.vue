<template>
  <div>
    <header>巡檢基本資料</header>
    <form class="form-row">
      <div
        class="form-group col-lg-4"
        v-for="(item, key, index) in basicOtherData['text']"
        :key="index"
      >
        <label for="exampleInputEmail1">{{ basicTitle[index] }}</label>
        <input
          type="text"
          class="form-control"
          aria-describedby="emailHelp"
          v-model="basicOtherData['text'][key]"
          :disabled="key !== 'InspectionID' ? true : false"
        />
      </div>
      <div class="form-group col-lg-4">
        <label for="weather">天氣</label>
        <select
          name
          id="weather"
          class="form-control"
          v-model="basicOtherData['Weather']"
        >
          <option value="1">晴</option>
          <option value="2">陰</option>
          <option value="3">雨</option>
        </select>
      </div>
      <div class="form-group col-lg-4">
        <label>設備型號</label>
        <select class="form-control" v-model="basicOtherData['Type']">
          <option
            v-for="(item, idx) in TypeData"
            value="item.ModelType"
            :key="item.CompanyID + idx"
          >
            {{ item.ModelType }}({{ item.CompanyNameShort }})
          </option>
        </select>
      </div>
    </form>
  </div>
</template>
<script>
import axios from "axios";
import vue from "vue";
import { CompanyProduct } from "@/API/apis.js";
export default {
  props: {
    requestData: {
      type: [String, Number, Object],
      required: true,
      default: "null",
    },
  },
  data() {
    return {
      basic: {
        reportNumber: "", //報告編號
        phone: "",
        iotnumber: "", //巡檢編號
        person: "", //檢測人員
        fixdate: "",
        starttime: "",
        endtime: "",
        setplace: "",
      },
      basicContent: {},
      basicWeather: "",
      basicType: "",
      basicTitle: [
        "維護人員",
        "巡檢儀器編號",
        "受檢感測器編號",
        "巡檢日期",
        "開始時間",
        "溫度",
        "相對溼度",
      ],
      basicOtherData: {
        text: {
          Name: "",
          InspectionID: "",
          IIT: "",
          StartDate: "",
          StartTime: "",
          Temp: "",
          Hum: "",
        },
        Weather: "", //天氣
        Type: "", //設備型號
      },
      TypeData: [],
    };
  },
  mounted() {
    this.getForm();
    console.log("basicOtherData", this.basicOtherData);
    axios
      .get(CompanyProduct, {
        params: {
          stid: "8001001",
        },
        headers: { JSESSIONID: vue.$cookies.get("JSESSIONID") },
      })
      .then((res) => {
        this.TypeData = res.data;
      });
  },
  watch: {
    requestData: {
      handler(val) {
        if (Object.keys(val).length !== 0) {
          console.log("Watch RequestData =>", val);
          this.basicOtherData["text"].Name = val.Name;
          this.basicOtherData["text"].IIT = val.IIT;
          this.basicOtherData["text"].StartTime = val.StartTime;
          this.basicOtherData["text"].StartDate = val.StartDate;
          this.basicOtherData["text"].Temp = val.Temp;
          this.basicOtherData["text"].Hum = val.Hum;
        }
      },
      immediate: true,
      deep: true,
    },
  },
  methods: {
    getForm() {
      this.$emit("getBasic", this.basicOtherData);
    },
  },
};
</script>

<style scoped>
header {
  text-align: center;
  font-size: 1.5rem;
}
</style>