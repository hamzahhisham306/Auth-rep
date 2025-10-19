const mongoose = require("mongoose");

const NotificationSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    message: {
        type: String,
        required: true
    },
    type: {
        type: String,
        enum: ['info', 'warning', 'success', 'error'],
        default: "info"
    },
    recipientType: {
        type: String,
        enum: ['all', 'specific', 'role'],
        default: "all"
    },
    recipients:[{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }],
    recipientRoles:[{
        type: String,
        enum: ['admin', 'instructor', 'student'],
        default: "student"
    }],
    sender:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    readBy:[{
        user:{
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        },
        readAt:{
            type: Date,
            default:Date.now
        }
    }],
    expiresAt:{
        type: Date,
    },
    priority:{
        type: String,
        enum: ['low', 'medium', 'high'],
        default: "low"
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
})
NotificationSchema.index({ createdAt: -1 });
NotificationSchema.index({ recipients: 1 });
NotificationSchema.index({ 'readBy.user': 1 });

module.exports = mongoose.model("NotificationTwo", NotificationSchema);