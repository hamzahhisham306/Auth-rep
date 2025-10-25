import Notification from '../models/Notification.js';  
import User from '../models/User.js';                  
import mongoose from 'mongoose';

const setupNotificationHandlers = (io, socket) => {
    socket.on('send-notification', async (data) => {
        try {
            const { title, message, type, recipients, recipientType, recipientRoles, sender, expiresAt, priority } = data;
            const notification = new Notification({  
                title,
                message,
                type,
                sender,
                priority,
                expiresAt,
                recipientType
            });
            await notification.save();

            if (recipientType === 'all') {
                const users = await User.find({}).select('_id');
                users.forEach(user => {
                    io.to(`user:${user._id}`).emit('receive-notification', notification);
                });
            }
            else if (recipientType === 'specific') {
                const users = await User.find({ _id: { $in: recipients } }).select('_id');
                users.forEach(user => {
                    io.to(`user:${user._id}`).emit('receive-notification', notification);
                });
            }
            else if (recipientType === 'role') {
                const users = await User.find({ role: { $in: recipientRoles } }).select('_id');
                users.forEach(user => {
                    io.to(`user:${user._id}`).emit('receive-notification', notification);
                });
            }

            socket.emit('notification-sent', { success: true, message: 'Notification sent successfully' });
        } catch (error) {
            console.error("Error creating notification:", error);
            socket.emit("notification-error", { message: "Failed to create notification" });
        }
    });
    
    socket.on('fetch-notifications', async (data) => {
        try {
            console.log("fetching notifications with data:", data);
            const { page = 1, limit = 10, userRole = 'user', userId = '68876a7f192980b9b767f08a' } = data;
            const skip = (page - 1) * limit;
            const userObjectId = new mongoose.Types.ObjectId(userId);
            
            const notifications = await Notification.aggregate([
                {
                    $match: {
                        $or: [
                            { recipientType: 'all' },
                            { recipients: userObjectId },
                            {
                                recipientType: 'role',
                                recipientRoles: userRole
                            }
                        ]
                    }
                },
                { $sort: { createdAt: -1 } },
                {
                    $addFields: {
                        isRead: {
                            $in: [userObjectId, '$readBy.user']
                        },
                        readAt: {
                            $let: {
                                vars: {
                                    readEntry: {
                                        $arrayElemAt: [
                                            {
                                                $filter: {
                                                    input: '$readBy',
                                                    as: 'rb',
                                                    cond: { $eq: ['$$rb.user', userObjectId] }
                                                }
                                            },
                                            0
                                        ]
                                    }
                                },
                                in: '$$readEntry.readAt'
                            }
                        }
                    }
                },
                { $skip: skip },
                { $limit: limit },
                {
                    $lookup: {
                        from: 'users',
                        localField: 'sender',
                        foreignField: '_id',
                        as: 'senderInfo'
                    }
                },
                {
                    $addFields: {
                        senderInfo: {
                            $arrayElemAt: ['$senderInfo', 0]
                        }
                    }
                },
                {
                    $project: {
                        title: 1,
                        message: 1,
                        type: 1,
                        priority: 1,
                        createdAt: 1,
                        isRead: 1,
                        readAt: 1,
                        'senderInfo.name': 1,
                        'senderInfo.email': 1
                    }
                }
            ]);
            
            const totalCount = await Notification.countDocuments({
                $or: [
                    { recipientType: 'all' },
                    { recipients: userObjectId },
                    {
                        recipientType: 'role',
                        recipientRoles: userRole
                    }
                ],
            });

            socket.emit('notifications-list', {
                success: true,
                data: notifications,
                pagination: {
                    currentPage: page,
                    totalPages: Math.ceil(totalCount / limit),
                    totalNotifications: totalCount,
                    hasMore: page * limit < totalCount
                }
            });

        } catch (error) {
            console.error("Error fetching notifications:", error);
            socket.emit("notifications-error", { message: "Failed to fetch notifications" });
        }
    });
};

export default setupNotificationHandlers;