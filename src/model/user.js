import  mongoose , {Schema, Document}  from "mongoose";




const MessageSchema  = new Schema({
    content : {
        type : String,
        required : true
    },
    createdAt : {
        type : Date,
        required : true,
        default  : Date.now()
    }
})




const UserSchema  = new Schema({
    userName : {
        type : String,
        required : [true, "UserName is required!"]
    },
    email : {
        type : String,
        required : true
    },
    password : {
        type : String,
        required : true
    },
    verifyCode : {
        type : String,
        required : true
    },
    verifyCodeExpiry : {
        type : Date,
        required : true,
    },
    isVerified : {
        type : Boolean,
        default : false
    },
    isAcceptingmessage : {
        type : Boolean,
        default : true
    },
    message : [MessageSchema]
},{timestamps : true})



const UserModel =  mongoose.model("User",UserSchema)



export default  UserModel;