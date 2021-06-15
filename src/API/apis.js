// 測試用
// var IP = 'http://localhost:3000'
// 佈署用
var IP = 'http://www.jsene.com/iotcentral'

// 測試用
var Switchs = IP + "/api_v2/switch/";
var AllLost = IP + "/api_v2/alllost/";
var Values = IP + "/api_v2/sensor/value/"; //查詢測值
var Item = IP + "/api_v2/sensor/item/"; //查詢側項
var Setting = IP + "/api_v2/sensor/setting"; //送出設定
var Login = IP + "/api_v2/login";
var Logout = IP + "/api_v2/logout";
var Check = IP + "/api_v2/check"
var Modal = IP + "/api_v2/news";
var offlinePj = IP + "/api_v2/offline/";
var info = IP + "/api_v2/sensor/info/";
var switchUpload = IP + "/api_v2/sensor/switch/fupload"
var switchDisc = IP + "/api_v2/sensor/switch/fdisconnect"
var Equal = IP + "/api_v2/equal/";
var Healthy = IP + "/api_v2/healthy/month/";
var History = IP + "/api_v2/history/"
var negative = IP + "/api_v2/negative/";
var Preset = IP + "/api_v2/sensor/setting";
var RecordPhoto = IP + "/api_v2/record/photo"
var RecordCheck = IP + "/api_v2/record/check"
var RecordInspection = IP + "/api_v2/record/Inspection"
var RecordChanging = IP + "/api_v2/record/changing"
var CompanyProduct = IP + "/api_v2/record/companyProduct"
export {
    OffLine,
    Switchs,
    AllLost,
    Equal,
    Values,
    Item,
    Setting,
    Login,
    Logout,
    Check,
    Modal,
    offlinePj,
    info,
    switchUpload,
    switchDisc,
    Healthy,
    History,
    negative,
    Preset,
    RecordPhoto,
    RecordCheck,
    RecordInspection,
    RecordChanging,
    CompanyProduct
}
