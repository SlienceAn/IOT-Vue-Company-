// 測試用
export let IP = ''
process.env.NODE_ENV === "development" ? IP = 'http://localhost:3000' : IP = 'http://www.jsene.com/iotcentral'
// export const IP = 'http://192.168.3.223'
// // 佈署用
// export const IP = 'http://www.jsene.com/iotcentral'
// 測試用
export const Switchs = IP + "/api_v2/switch/";
export const AllLost = IP + "/api_v2/alllost/";
export const Values = IP + "/api_v2/sensor/value/"; //查詢測值
export const Item = IP + "/api_v2/sensor/item/"; //查詢側項
export const Setting = IP + "/api_v2/sensor/setting"; //送出設定
export const Login = IP + "/api_v2/login";
export const Logout = IP + "/api_v2/logout";
export const Check = IP + "/api_v2/check"
export const Modal = IP + "/api_v2/news";
export const offlinePj = IP + "/api_v2/offline/";
export const info = IP + "/api_v2/sensor/info/";
export const switchUpload = IP + "/api_v2/sensor/switch/fupload"
export const switchDisc = IP + "/api_v2/sensor/switch/fdisconnect"
export const Equal = IP + "/api_v2/equal/";
export const Healthy = IP + "/api_v2/healthy/month/";
export const History = IP + "/api_v2/history/"
export const negative = IP + "/api_v2/negative/";
export const Preset = IP + "/api_v2/sensor/setting";
export const RecordPhoto = IP + "/api_v2/record/photo"
export const RecordCheck = IP + "/api_v2/record/check"
export const RecordInspection = IP + "/api_v2/record/Inspection"
export const RecordChanging = IP + "/api_v2/record/changing"
export const CompanyProduct = IP + "/api_v2/record/companyProduct"
export const ExcelLink = IP + "/api_v2/getExcel"
