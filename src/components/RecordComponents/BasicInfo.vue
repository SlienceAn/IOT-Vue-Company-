<template>
  <div>
    <header>巡檢基本資料</header>
    <!-- <form class="form-row">
      <div class="form-group col-lg-4" v-for="(item, index) in newbasic.information" :key="index">
        <label for="exampleInputEmail1">{{ item.title }}</label>
        <input
          type="text"
          class="form-control"
          aria-describedby="emailHelp"
          v-model="basicContent[index]"
          :disabled="item.disabled"
        />
      </div>
      <div class="form-group col-lg-3">
        <label for="weather">天氣</label>
        <select name id="weather" class="form-control" v-model="basicContent[7]">
          <option value="1">晴</option>
          <option value="2">陰</option>
          <option value="3">雨</option>
        </select>
      </div>
    </form> -->
    <!--------------------------->
    <form class="form-row">
      <div
        class="form-group col-lg-4"
        v-for="(item, key, index) in basicOtherData"
        :key="index"
      >
        <label for="exampleInputEmail1">{{ basicTitle[index] }}</label>
        <input
          type="text"
          class="form-control"
          aria-describedby="emailHelp"
          v-model="basicOtherData[key]"
          :disabled="key !== 'InspectionID' ? true : false"
        />
      </div>
      <div class="form-group col-lg-4">
        <label>設備型號</label>
        <select class="form-control"></select>
      </div>
    </form>
  </div>
</template>
<script>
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
      basicContent: [],

      newbasic: {
        information: [
          { title: "維護人員", disabled: true }, //ID
          { title: "巡檢儀器編號", disabled: false }, //InspectionID
          { title: "受檢感測器編號", disabled: true }, //IIT
          { title: "巡檢日期", disabled: true }, //StartDate
          { title: "開始時間", disabled: true }, //StartTime
          { title: "溫度", disabled: true }, //Temp
          { title: "相對溼度", disabled: true }, // Hum
        ],
        weather: {
          title: "天氣狀況",
          disabled: false,
        },
      },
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
        Name: "",
        InspectionID: "",
        IIT: "",
        StartDate: "",
        StartTime: "",
        Temp: "",
        Hum: "",
      },
    };
  },
  mounted() {
    console.log(this.requestData); //空
    this.basicContent[0] = this.requestData;
  },
  watch: {
    requestData: {
      handler(val) {
        if (Object.keys(val).length !== 0) {
          this.basicOtherData.Name = val.Name;
          this.basicOtherData.IIT = val.IIT;
          this.basicOtherData.StartTime = val.StartTime;
          this.basicOtherData.StartDate = val.StartDate;
          this.basicOtherData.Temp = val.Temp;
          this.basicOtherData.Hum = val.Hum;
        }
      },
      immediate: true,
      deep: true,
    },
  },
  methods: {
    getForm() {
      this.$emit("getBasic", this.basicContent);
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