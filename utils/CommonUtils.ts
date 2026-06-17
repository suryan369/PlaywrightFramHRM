import cryptoJs from 'crypto-js';

export default class CommonUtils {

    private secretkey: string;
    /**
     * Initialize the secret key for encryption and decryption from environment variable
     */
    constructor() {
        this.secretkey = process.env.SECRET_KEY ? process.env.SECRET_KEY : "";

    }
    /**
     * Provide Encrpted data fom string 
     * @param data 
     * @returns 
     */
    public encryptData(data: string) {
        const encrptedData = cryptoJs.AES.encrypt(data, this.secretkey).toString();
        console.log(encrptedData);
        return encrptedData;

    }
    /**
     * Provide decrypted data in string format
     * @param encdata 
     * @returns decryptedData
     */
    public decryptData(encdata: string) {
        const decryptedData = cryptoJs.AES.decrypt(encdata, this.secretkey).toString(cryptoJs.enc.Utf8);
        return decryptedData;
    }



}