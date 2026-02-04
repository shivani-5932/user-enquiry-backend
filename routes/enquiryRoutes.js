let express=require("express");
const { enquiryInsert, enquiryList, enquiryDelete, enquiryUpdate } = require("../controllers/userEnquiry");
let enquiryRoute=express.Router();

enquiryRoute.post('/enquiry-insert',enquiryInsert);
enquiryRoute.get('/enquiry-view',enquiryList);
enquiryRoute.delete('/enquiry-delete', enquiryDelete);
enquiryRoute.put('/enquiry-update',enquiryUpdate);

module.exports=enquiryRoute;

