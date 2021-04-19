<template>
  <div>
    <Loading v-show="LoadingVisible" />
    <div class="title-text">
      <router-link class="btn btn-primary" style="margin-bottom:10px;" to="/IotHealth">返回</router-link>
    </div>
    <div class="large" v-show="!LoadingVisible">
      <div class="card card-bottom">
        <div class="card-header bg-dark text-white">{{date}}月斷線紀綠</div>
        <div class="card-body card-nopadding">
          <table class="table table-striped table-bordered">
            <thead>
              <tr>
                <th v-for="(item,index) in header" :key="index">{{item}}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(col, index) in tableData" :key="index">
                <td
                  v-for="(row, index) in col "
                  v-if="index=='StartDateTime'|| index=='EndDateTime' || index=='Duration_Date'"
                  :key="index"
                >{{row}}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="card card-bottom">
        <div class="card-header bg-dark text-white">{{date}}月斷線小時分析</div>
        <div class="card-body">
          <div class="col-lg-12">
            <canvas id="BarChart" width="400px" height="200px"></canvas>
          </div>
        </div>
      </div>
      <div class="card card-bottom">
        <div class="card-header bg-dark text-white">{{date}}月復線時數分析</div>
        <div class="card-body">
          <div class="col-lg-12">
            <canvas id="PieChart" width="400px" height="200px"></canvas>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { History } from "@/API/apis";
import Chart from "chart.js";
import ChartDataLabels from "chartjs-plugin-datalabels";
import moment from "moment";
import vue from "vue";
import axios from "axios";
import Loading from "@/components/Loading";

export default {
  components: {
    Loading
  },
  data() {
    return {
      header: [
        "斷線時間",
        "復線時間",
        "持續時間"
      ],
      tableData: "",
      pjid: "",
      stid: "",
      date: "",
      BarChartData: [],
      PieChartData: [],
      LoadingVisible: false
    };
  },
  mounted() {
    this.LoadingVisible = true;
    this.stid = this.$route.query.healthData;
    this.pjid = this.$route.query.pjid;
    this.date = this.$route.query.hdate;
    let startDate = moment(this.date).format("YYYY-MM-DD HH:mm");
    let endDate = moment(this.date)
      .endOf("month")
      .format("YYYY-MM-DD HH:mm");
    const newUrl = `${History}offline/${this.pjid}?stid=${this.stid}&date=${startDate}~${endDate}`;
    let config = {
      headers: {
        JSESSIONID: vue.$cookies.get("JSESSIONID")
      }
    };
    axios
      .get(encodeURI(newUrl), config)
      .then(res => {
        this.LoadingVisible = false;
        this.tableData = res.data;

        this.BarChartData = new Array(24);
        this.BarChartData.fill(0);
        this.PieChartData = new Array(4);
        this.PieChartData.fill(0);

        this.tableData.forEach(element => {
          this.BarChartData[moment(element.StartDateTime).hours()] += 1;

          if (element.Duration > 240) {
            this.PieChartData[3] += 1;
          }
          if (element.Duration <= 240 && element.Duration >= 61) {
            this.PieChartData[2] += 1;
          }
          if (element.Duration <= 60 && element.Duration >= 6) {
            this.PieChartData[1] += 1;
          }
          if (element.Duration <= 5) {
            this.PieChartData[0] += 1;
          }
        });
        this.showBarChart();
        this.showPieChart();
      })

      .catch(err => {
        console.log(err);
      });
  },
  methods: {
    showBarChart() {
      const ctx = document.getElementById("BarChart");
      let label = [];
      for (var i = 0; i < 24; i++) {
        label.push(i);
      }

      var batchart = new Chart(ctx, {
        type: "bar",
        data: {
          labels: label,
          datasets: [
            {
              label: "斷線次數",
              data: this.BarChartData,
              backgroundColor: "rgba(255, 149, 35, 0.8)",
              borderWidth: 2,
              minBarLength: 1
            }
          ]
        },
        options: {
          tooltips: {
            titleAlign: "center",
            callbacks: {
              title: function(tooltipItems, data) {
                return tooltipItems[0].xLabel + " 時";
              },
              label: function(tooltipItems, data) {
                return " 斷線次數: " + tooltipItems.yLabel + " 次";
              }
            }
          },
          scales: {
            yAxes: [
              {
                ticks: {
                  beginAtZero: true,
                  stepSize: 1,
                  max: Math.max(...this.BarChartData) + 1
                }
              }
            ],
            xAxes: [
              {
                gridLines: {
                  display: false
                }
              }
            ]
          },
          plugins: {
            datalabels: {
              anchor: "end",
              align: "top",
              font: {
                size: 20,
                family: "微軟正黑體"
              },
              formatter: function(value, context) {
                if (value == 0) return null;
                else return value;
              }
            }
          }
        }
      });
    },
    showPieChart() {
      const ctx = document.getElementById("PieChart");
      var myChart = new Chart(ctx, {
        type: "pie",
        data: {
          labels: [
            "5分鐘內復線次數",
            "1小時內復線次數",
            "4小時內復線次數",
            "4小時後才復線次數"
          ],
          datasets: [
            {
              data: this.PieChartData,
              backgroundColor: [
                "rgba(255, 99, 132, 0.8)",
                "rgba(54, 162, 235, 0.8)",
                "rgba(255, 206, 86, 0.8)",
                "rgba(255, 0, 0, 0.8)"
              ],
              borderColor: [
                "rgba(255, 99, 132, 1)",
                "rgba(54, 162, 235, 1)",
                "rgba(255, 206, 86, 1)",
                "rgba(75, 192, 192, 1)"
              ],
              borderWidth: 0.5
            }
          ]
        },
        options: {
          tooltips: {
            titleAlign: "center",
            callbacks: {
              label: function(tooltipItems, data) {
                var index = tooltipItems["index"];
                return (
                  " " +
                  data["labels"][index] +
                  ": " +
                  data["datasets"][0]["data"][index] +
                  " 次"
                );
              }
            }
          },
          scales: {
            yAxes: [
              {
                ticks: {
                  beginAtZero: true
                },
                display: false
              }
            ]
          },
          plugins: {
            datalabels: {
              color: "black",
              font: {
                size: 20,
                family: "微軟正黑體"
              },
              formatter: function(value, context) {
                if (value == 0) return null;
                else return value + " 次";
              }
            }
          }
        }
      });
    }
  }
};
</script>
<style scoped>
.card-bottom {
  margin-bottom: 1.25rem;
}
.card-nopadding {
  padding: 0px;
}
.table {
  margin-bottom: 0px;
}
.title-text {
  display: flex;
}
</style>