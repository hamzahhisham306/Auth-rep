const Notifcation = require('../models/Notification');
const User = require('../models/User');
const setupNotificationHandlers = (io, socket) => {
    socket.on('send-notification', async (data) => {
        try {
            const { title, message, type, recipients, recipientType, recipientRoles, sender, expiresAt, priority } = data;
            const notifcation = new Notifcation({
                title,
                message,
                type,
                sender,
                priority,
                expiresAt,
                recipientType
            })
            await notifcation.save();
            const connectedSockets = await io.fetchSockets();
            const connectedUserIds = new Set(connectedSockets.map(s => s.userId));

            if (recipientType === 'all') {
                const users = await User.find({}).select('_id');
                users.forEach(user => {
                    if (connectedUserIds.has(user._id.toString())) {
                        io.to(`user:${user._id}`).emit('receive-notification', notifcation);
                    }
                });

            }
            else if (recipientType === 'specific') {
                const users = await User.find({ _id: { $in: recipients } }).select('_id');
                users.forEach(user => {
                    if (connectedUserIds.has(user._id.toString())) {
                        io.to(`user:${user._id}`).emit('receive-notification', notifcation);
                    }
                });
            }
            else if (recipientType === 'role') {
                const users = await User.find({ role: { $in: recipientRoles } });

                users.forEach(user => {
                    if (connectedUserIds.has(user._id.toString())) {
                        io.to(`user:${user._id}`).emit('receive-notification', notifcation);
                    }
                });
            }
        } catch (error) {
            console.error("Error creating notification:", error);
            socket.emit("notification-error", { message: "Failed to create notification" });
        }
    })
}



module.exports = {
    setupNotificationHandlers
};