let express=require("express");
const enquiry = require("../models/enquiry.model");


let enquiryInsert= (req, res)=>{
    let {sName,sEmail,sPhone,sMessage}=req.body;
    let createRes= new enquiry({
        name:sName,
        email:sEmail,
        phone:sPhone,
        message:sMessage
    });
    createRes.save().then(()=>{
        res.send({status:1, message:"Enquiry saves successfully", insertRes:createRes});
    }).catch((err)=>{
        res.send({status:0, message:"Error while saving enquiry", error:err});
    })   
}


let enquiryList=async(req , res)=>{
    let readRes= await enquiry.find();
    res.status(200).json({status:1, message:"Enquiry list", data:readRes});
}

let enquiryDelete=async (req ,res)=>{
    let enquiryId=req.params.id;
    let deleteRes= await enquiry.deleteOne({_id:enquiryId});
    res.send({status:1,message:"Enquiry deleted successfully", id:enquiryId, delRes:deleteRes});
}

let enquiryUpdate= async (req , res)=>{
    let enquiryId=enquiry.params.id;
    let {sName, sEmail, sphone, smessage}= req.body;
    let updateData={
        name:sName,
        email:sEmail,
        phone:sphone,
        message:smessage
    }
    let updateRes=await enquiryModel({_id:enquiryId},updateData);
    res.status(200).json({status:1, message:"Enquiry updated usccessfully",id: enquiryId,updateRes:updateRes});
}
module.exports={enquiryInsert, enquiryList, enquiryDelete, enquiryUpdate};