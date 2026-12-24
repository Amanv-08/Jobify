import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema({

    // User who will receive the notification
    recipient: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },

    // Notification message
    message: {
        type: String,
        required: true
    },

    // Whether notification has been read
    isRead: {
        type: Boolean,
        default: false
    },

    // Related application
    application: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Application'
    }

}, { timestamps: true });

const Notification = mongoose.model('Notification', notificationSchema);

export default Notification;