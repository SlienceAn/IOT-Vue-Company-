<template>
  <div>
    <div class="row" style="margin-bottom: 1rem">
      <div class="col-lg-12 col-md-12">
        <div class="card">
          <div class="card-header card-header-offline bg-danger">
            <h4 class="card-title" style="color: #fff">
              斷線中 ({{ offlineData.length }})
            </h4>
          </div>
          <div class="card-body table-responsive">
            <table class="table table-hover" id="offlinetable">
              <thead>
                <th v-for="col in Athead" :key="col">
                  <div class="d-flex">
                    <span class="mr-2">{{ col }}</span>
                    <i
                      class="material-icons sort"
                      v-if="col === '斷線累積時數'"
                      @click="sortTime"
                    >
                      sort
                    </i>
                  </div>
                </th>
              </thead>
              <tbody>
                <tr v-if="offlineData.length == 0">
                  <td>無</td>
                </tr>
                <tr v-for="(row, index) in offlineData">
                  <td>{{ row.STID }}</td>
                  <td>{{ row.IIT }}</td>
                  <td>{{ row.Desc }}</td>
                  <td>{{ row.StartDateTime }}</td>
                  <td>{{ row.Days }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
    <div class="row" style="margin-bottom: 1rem">
      <div class="col-lg-12 col-md-12">
        <div class="card">
          <div class="card-header card-header-equal bg-success">
            <h4 class="card-title" style="color: #fff">
              定值中 ({{ equalData.length }})
            </h4>
          </div>
          <div class="card-body table-responsive">
            <table class="table table-hover" id="equaltable">
              <thead>
                <th v-for="col in Bthead">{{ col }}</th>
              </thead>
              <tbody>
                <tr v-if="equalData == 0">
                  <td>無</td>
                </tr>
                <tr v-for="(col, index) in equalData">
                  <td>{{ col.STID }}</td>
                  <td>{{ col.IIT }}</td>
                  <td>{{ col.Desc }}</td>
                  <td>{{ col.Type }}</td>
                  <td>{{ col.EqualDate }}</td>
                  <td>{{ col.Times }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
    <div class="row">
      <div class="col-lg-12 col-md-12">
        <div class="card">
          <div class="card-header card-header-negative bg-warning">
            <h4 class="card-title" style="color: #fff">
              零值(負值)中 ({{ negativeData.length }})
            </h4>
          </div>
          <div class="card-body table-responsive">
            <table class="table table-hover" id="negativetable">
              <thead>
                <th v-for="col in Cthead" :key="col">{{ col }}</th>
              </thead>
              <tbody>
                <tr v-if="negativeData == 0">
                  <td>無</td>
                </tr>
                <tr v-for="(col, index) in negativeData" :key="col">
                  <td>{{ col.STID }}</td>
                  <td>{{ col.IIT }}</td>
                  <td>{{ col.Desc }}</td>
                  <td>{{ col.Type }}</td>
                  <td>{{ col.StartDateTime }}</td>
                  <td>{{ col.Duration }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  props: ["offlineData", "equalData", "negativeData"],
  data() {
    return {
      isSort: false,
      Athead: ["STID", "IIT", "Desc", "斷線時間", "斷線累積時數"],
      Bthead: ["STID", "IIT", "Desc", "測項", "定值時間", "定值累積時數"],
      Cthead: ["STID", "IIT", "Desc", "測項", "零值時間", "零值累積時數"],
    };
  },
  methods: {
    sortTime() {
      this.offlineData.sort((min, max) => {
        if (this.isSort) return min["Duration"] - max["Duration"];
        else return max["Duration"] - min["Duration"];
      });
      this.isSort = !this.isSort;
    },
  },
};
</script>

<style scoped>
.table th {
  border-top: none;
}
.sort {
}
.sort:hover {
  cursor: pointer;
}
</style>