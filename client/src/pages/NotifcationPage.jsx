import { Controller, useForm } from 'react-hook-form';
import './Notifcations.css';
import { toast } from 'react-toastify';
import { useSelector } from 'react-redux';
import { useState } from 'react';
import { getSocket } from '../lib/socket';

const SendNotification = () => {
    const { isConnected } = useSelector(state => state.socket);
    const { user } = useSelector(state => state.auth);
    const socket = getSocket();
    const [createLoading, setCreateLoading] = useState(false);
    const [users, setUsers] = useState([]);
    const [recipientType, setRecipientType] = useState('all');

    const {
        register,
        handleSubmit,
        control,
        reset,
        formState: { errors }
    } = useForm({
        defaultValues: {
            title: '',
            message: '',
            type: 'info',
            recipientType: 'all',
            recipients: [],
            recipientRoles: [],
            priority: 'medium',
            expiresAt: ''
        }
    });
    
    const onSubmit = async (data) => {
        if (!isConnected) {
            toast.error('Connection not available. Please try again.');
            return;
        }
        
        setCreateLoading(true);
        
        const notificationData = {
            ...data,
            sender: user?._id,
            recipients: data.recipientType === 'specific' ? data.recipients : [],
            recipientRoles: data.recipientType === 'role' ? data.recipientRoles : [],
            expiresAt: data.expiresAt || null
        };
        
        if (socket && isConnected) {
            socket.emit('send-notification', notificationData);
            
            socket.once('notification-sent', (response) => {
                setCreateLoading(false);
                toast.success('Notification sent successfully');
                reset();
            });
            
            socket.once('notification-error', (error) => {
                setCreateLoading(false);
                toast.error(error.message || 'Failed to send notification');
            });
        }
    };
    
    return (
        <div className="notification-container">
            <div className="notification-card">
                <h2 className="notification-title">Send Notification</h2>

                {isConnected && (
                    <div className="notification-alert">
                        <p className="notification-alert-text">
                            {!isConnected ? 'Not connected to server. Please check your connection.' : 'Connected notification system.'}
                        </p>
                    </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="notification-form">
                    <div className="form-group">
                        <label className="form-label">
                            Title <span className="required-indicator">*</span>
                        </label>
                        <input
                            type="text"
                            {...register('title', { required: 'Title is required' })}
                            className="form-input"
                            placeholder="Enter notification title"
                        />
                        {errors.title && (
                            <p className="form-error">{errors.title.message}</p>
                        )}
                    </div>

                    <div className="form-group">
                        <label className="form-label">
                            Message <span className="required-indicator">*</span>
                        </label>
                        <textarea
                            {...register('message', { required: 'Message is required' })}
                            rows={4}
                            className="form-textarea"
                            placeholder="Enter notification message"
                        />
                        {errors.message && (
                            <p className="form-error">{errors.message.message}</p>
                        )}
                    </div>

                    <div className="form-grid">
                        <div className="form-group">
                            <label className="form-label">
                                Type
                            </label>
                            <select
                                {...register('type')}
                                className="form-select"
                            >
                                <option value="info">Info</option>
                                <option value="success">Success</option>
                                <option value="warning">Warning</option>
                                <option value="error">Error</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">
                                Priority
                            </label>
                            <select
                                {...register('priority')}
                                className="form-select"
                            >
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">
                            Send To
                        </label>
                        <Controller
                            name="recipientType"
                            control={control}
                            render={({ field }) => (
                                <select
                                    {...field}
                                    onChange={(e) => {
                                        field.onChange(e);
                                        setRecipientType(e.target.value);
                                    }}
                                    className="form-select"
                                >
                                    <option value="all">All Users</option>
                                    <option value="role">By Role</option>
                                    <option value="specific">Specific Users</option>
                                </select>
                            )}
                        />
                    </div>

                    {recipientType === 'role' && (
                        <div className="form-group">
                            <label className="form-label">
                                Select Roles
                            </label>
                            <div className="checkbox-group">
                                <label className="checkbox-label">
                                    <input
                                        type="checkbox"
                                        value="student"
                                        {...register('recipientRoles')}
                                        className="checkbox-input"
                                    />
                                    <span>Students</span>
                                </label>
                                <label className="checkbox-label">
                                    <input
                                        type="checkbox"
                                        value="instructor"
                                        {...register('recipientRoles')}
                                        className="checkbox-input"
                                    />
                                    <span>Instructors</span>
                                </label>
                                <label className="checkbox-label">
                                    <input
                                        type="checkbox"
                                        value="admin"
                                        {...register('recipientRoles')}
                                        className="checkbox-input"
                                    />
                                    <span>Admins</span>
                                </label>
                            </div>
                        </div>
                    )}

                    {recipientType === 'specific' && (
                        <div className="form-group">
                            <label className="form-label">
                                Select Users
                            </label>
                            <div className="user-list-container">
                                {users?.map((user) => (
                                    <label key={user._id} className="user-list-item">
                                        <input
                                            type="checkbox"
                                            value={user._id}
                                            {...register('recipients')}
                                            className="checkbox-input"
                                        />
                                        <span className="user-list-text">
                                            {user.userName} ({user.userEmail}) - {user.role}
                                        </span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="form-group">
                        <label className="form-label">
                            Expires At (Optional)
                        </label>
                        <input
                            type="datetime-local"
                            {...register('expiresAt')}
                            className="form-input"
                        />
                    </div>

                    <div className="form-actions">
                        <button
                            type="submit"
                            disabled={createLoading || !isConnected}
                            className="submit-button"
                        >
                            {createLoading ? 'Sending...' : 'Send Notification'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default SendNotification;