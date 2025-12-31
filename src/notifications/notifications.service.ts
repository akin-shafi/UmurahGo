// notifications.service.ts

import { Injectable } from '@nestjs/common';

export interface Notification {
  id?: string;
  userId: string;
  title: string;
  message: string;
  read?: boolean;
  createdAt?: Date;
}

@Injectable()
export class NotificationService {
  private notifications: Notification[] = [];

  async sendNotification(notification: Notification): Promise<Notification> {
    const newNotification: Notification = {
      ...notification,
      id: (this.notifications.length + 1).toString(),
      read: false,
      createdAt: new Date(),
    };
    this.notifications.push(newNotification);
    return newNotification;
  }

  async getUserNotifications(userId: string): Promise<Notification[]> {
    return this.notifications.filter((n) => n.userId === userId);
  }

  async markAsRead(notificationId: string): Promise<Notification> {
    const notification = this.notifications.find((n) => n.id === notificationId);
    if (!notification) throw new Error('Notification not found');
    notification.read = true;
    return notification;
  }

  async deleteNotification(notificationId: string): Promise<void> {
    this.notifications = this.notifications.filter((n) => n.id !== notificationId);
  }
}