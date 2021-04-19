import CryptoJS from 'crypto-js'

var Secret = "secret key : I have pen"

function EnCrypt(NeedEncypt){
    return CryptoJS.AES.encrypt(NeedEncypt, Secret).toString();
}

function Decrypt(NeedDecrypt){
    var bytes  = CryptoJS.AES.decrypt(NeedDecrypt, Secret);
    return bytes.toString(CryptoJS.enc.Utf8);
}

export {
    EnCrypt,
    Decrypt
}