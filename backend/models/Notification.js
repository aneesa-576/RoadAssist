const mongoose = require('mongoose')
const notificationSchema=new mongoose.Schema({
    //Receiver
    recievedId:{
        type:mongoose.Schema.Types.ObjectId,
        requires:true
    },
    receiverType:{
        type:String,
        enum:['user','provider','admin'],
        required: true
    },
    //Notification Info
    title:{
        type:String,
        required:true
    },
    meassage:{
        type:String,
        required: true
    },
    type:{
        type:String,
        enum:[
            'request_created',    //new request created
            'request_accepted',   //provider accepted
            'request_ongoing',    //service started
            'request_completed',  //service completed
            'request_cancelled',  //payment done
            'review_receiver',    //got a new reviewd
            'account_verified',   //account verified
            'general'             //general notification
        ],
        default: 'general'
    },
    //Reference
    referenceType:{
        type: String,
        enum:['ServiceRequest','Payment','Review',null],
        default:null
    },
    //Status
    isRead:{ type:Boolean, default: false},
    readAt:{ type:Date, default: null}
},{ timestamp:true});
module.exposts = mongoose.model('Notification',notificationSchema);
