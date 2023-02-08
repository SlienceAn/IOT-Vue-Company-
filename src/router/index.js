import Vue from 'vue'
import Router from 'vue-router'
import Login from '@/components/Login'
import IotIndex from '@/components/IotIndex'
import MainPanel from '@/components/MainPanel'
import UpdateParams from '@/components/UpdateParams'
import IotData from '@/components/IotData'
import History from '@/components/History'
import RecordForm from '@/components/RecordComponents/RecordForm'
import IotHealth from '@/components/IotHealth'
import HealthChart from '@/components/HealthChart'
import MaintainForm from '@/components/RecordComponents/MaintainForm'
import MaintainImgDownload from '@/components/RecordComponents/MaintainImgDownload'
import ModifyStation from '@/components/ModifyStation'
import ReportExcel from '@/components/RecordComponents/ReportExcel'
import ExcelUpload from '@/components/ExcelUpload'
import Demo from '@/components/AIOT/Demo'
Vue.use(Router)

export default new Router({
  mode: 'history',
  base: process.env.NODE_ENV === 'development' ? __dirname : '/iotcentral/',
  routes: [
    {
      path: '',
      name: 'Login',
      component: Login
    },
    {
      path: '/Login',
      name: 'Login',
      component: Login
    },
    {
      path: '/IotIndex',
      name: 'IotIndex',
      component: IotIndex,
      children: [
        {
          path: '',
          name: 'Dashboard',
          component: MainPanel
        },
        {
          path: '/MainPanel',
          name: 'Dashboard',
          component: MainPanel
        },
        {
          path: '/UpdateParams',
          name: '參數設定',
          component: UpdateParams
        },
        {
          path: '/RecordForm',
          name: 'RecordForm',
          component: RecordForm,
        },
        {
          path: '/History',
          name: '歷史事件查詢',
          component: History
        },
        {
          path: '/IotHealth',
          name: '健康度分析',
          component: IotHealth,
        },
        {
          path: '/HealthChart',
          name: '健康度分析圖表',
          component: HealthChart
        },
        {
          path: '/MaintainForm',
          name: '感測器巡檢維護照片',
          component: MaintainForm
        },
        {
          path: '/MaintainImgDownload',
          name: '感測器巡檢維護照片下載',
          component: MaintainImgDownload
        },
        {
          path: '/ExcelUpload/:userName',
          name: '上傳Excel',
          component: ExcelUpload,
          props: true
        },
        {
          path: '/ReportExcel',
          name: '查詢巡檢表報表',
          component: ReportExcel
        },
        {
          path: '/ModifyStation/:stid',
          name: '一換一設定頁',
          component: ModifyStation,
          props: true
        },
        {
          path: '/AIOT/Demo',
          name: 'AIOT-Demo',
          component: Demo
        }
      ]
    },
    {
      path: '/IotData',
      name: 'IotData',
      component: IotData
    },
    {
      path: '*',
      name: 'Login',
      component: Login
    }

  ]
})
