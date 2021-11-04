<template>
  <div>
    <div class="card col-lg-6 p-0 mb-3">
      <div class="card-header">
        <strong>ㄧ、周圍環境描述</strong>
      </div>
      <div class="card-body">
        <input
          type="text"
          class="form-control"
          placeholder="請輸入內容"
          v-model="Record['Environmental']"
        />
      </div>
    </div>
    <div class="card mb-3">
      <div class="card-header">
        <strong>二、設備外觀檢查</strong>
      </div>
      <div class="card-body">
        <div class="row">
          <div
            class="form-group col-lg-4"
            v-for="item in VisualInspection"
            :key="item.id"
          >
            <label for>{{ item.title }}</label>
            <select name id class="form-control" v-model="Record[item.key]">
              <option v-for="i in item.options" :key="i.id" :value="i.value">
                {{ i.value }}
              </option>
            </select>
            <input
              type="text"
              class="form-control"
              v-show="Record[item.key] === '其他'"
              v-model="RecordOther[item.key]"
              placeholder="請輸入內容"
            />
          </div>
          <!-- <div class="form-group col-lg-4">
            <label for="exampleInputEmail1">檢測儀器與受檢設備相對位置</label>
            <input
              type="text"
              class="form-control"
              aria-describedby="emailHelp"
              v-model="Record['SetLocal']"
            />
          </div> -->
          <!-- <div class="form-group col-lg-4">
            <label for="exampleInputEmail1">設備布設高度</label>
            <input
              type="text"
              class="form-control"
              aria-describedby="emailHelp"
              v-model="Record['SetHeight']"
            />
          </div> -->
          <div class="form-group col-lg-4">
            <div>
              <label for="exampleInputEmail1">設備固定檢查</label>
            </div>
            <div class="custom-control custom-radio custom-control-inline">
              <input
                type="radio"
                id="customRadioInline1"
                name="radioOption"
                class="custom-control-input"
                value="扣件固定良好無鬆動"
                v-model="Record['FixedCheck']"
              />
              <label class="custom-control-label" for="customRadioInline1"
                >扣件固定良好無鬆動</label
              >
            </div>
            <div class="custom-control custom-radio custom-control-inline">
              <input
                type="radio"
                id="customRadioInline2"
                name="radioOption"
                class="custom-control-input"
                value="扣件鬆動已重新加強鎖緊"
                v-model="Record['FixedCheck']"
              />
              <label class="custom-control-label" for="customRadioInline2"
                >扣件鬆動已重新加強鎖緊</label
              >
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="row">
      <div class="form-group col-lg-12 col-md-12 col-sm-12">
        <div class="card">
          <div class="card-header">
            <strong>三、感測器清潔</strong>
          </div>
          <div class="card-body">
            <form>
              <select name id class="form-control" v-model="Record['Clean']">
                <option>內外箱清潔、內部積塵清潔、濾棉更換完成</option>
              </select>
            </form>
          </div>
        </div>
      </div>
      <div class="form-group col-lg-6 mb-3">
        <div class="card">
          <div class="card-header"><strong>四、設備周邊檢查</strong></div>
          <div class="card-body">
            <select class="form-control" v-model="Record['Surrounding1M']">
              <option v-for="item in Device1MCheck" :key="item.id">
                {{ item.value }}
              </option>
            </select>
            <input
              v-show="Record['Surrounding1M'] === '其他'"
              class="form-control"
              v-model="RecordOther['Surrounding1M']"
              placeholder="請輸入內容"
            />
          </div>
        </div>
      </div>
      <div class="form-group col-lg-6 mb-3">
        <div class="card">
          <div class="card-header">
            <strong>五、設備周邊50公尺新增排放源</strong>
          </div>
          <div class="card-body">
            <select class="form-control" v-model="Record['Surrounding50M']">
              <option v-for="item in Device50M" :key="item.id">
                {{ item.value }}
              </option>
            </select>
            <input
              v-show="Record['Surrounding50M'] === '其他'"
              class="form-control"
              v-model="RecordOther['Surrounding50M']"
              placeholder="請輸入內容"
            />
          </div>
        </div>
      </div>
      <div class="form-group col-lg-4">
        <div class="card">
          <div class="card-header">
            <strong>六、確認感測器數值是否穩定</strong>
          </div>
          <div class="card-body">
            <form>
              <select class="form-control" v-model="Record['ValueStable']">
                <option>是</option>
                <option>否</option>
              </select>
            </form>
          </div>
        </div>
      </div>
      <div class="form-group col-lg-4">
        <div class="card">
          <div class="card-header">
            <strong>七、維運檢修紀錄</strong>
          </div>
          <div class="card-body">
            <form>
              <select class="form-control" v-model="Record['FixRecord']">
                <option>無</option>
                <option>更換備機</option>
                <option>更換料件</option>
              </select>
            </form>
          </div>
        </div>
      </div>
      <div class="form-group col-lg-4">
        <div class="card">
          <div class="card-header">
            <strong>八、感測器遷移評估</strong>
          </div>
          <div class="card-body">
            <form>
              <select class="form-control" v-model="Record['Migrate']">
                <option>無須遷移</option>
                <option>建議評估遷移</option>
              </select>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { Device1MCheck, Device50M, VisualInspection } from "@/API/store";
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
      Device1MCheck,
      Device50M,
      VisualInspection,
      Record: {
        Environmental: "", //周遭環境描述
        LockCheck: "", //箱體開關及鎖頭檢查
        Outside: "", //設備外部狀況
        Electricity: "", //電源接續現況
        FixedCheck: "", //radio
        Clean: "", //感測器清潔
        Surrounding1M: "", //設備周邊檢查
        Surrounding50M: "", //設備周邊50公尺排放源
        ValueStable: "", //數值是否穩定
        FixRecord: "", //維運檢修紀錄
        Migrate: "", //遷移評估
      },
      RecordOther: {
        LockCheck: "",
        Outside: "",
        Electricity: "",
        Surrounding1M: "",
        Surrounding50M: "",
      },
    };
  },
  mounted() {
    this.getMaintainRecord();
  },
  methods: {
    getMaintainRecord() {
      this.$emit("getRecord", this.Record);
      this.$emit("getRecordOther", this.RecordOther);
    },
  },
};
</script>

<style scoped>
header {
  text-align: center;
  font-size: 1.5rem;
}
input[type="checkbox"] {
  zoom: 1.5;
}
</style>