import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Body,
  Param,
} from '@nestjs/common';
import { NotificationService } from './notifications.service';
import type { Notification } from './notifications.service'; // ← Use 'import type'

@Controller('notifications')
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  // Send notification
  @Post()
  async send(@Body() body: Notification) {
    return this.notificationService.sendNotification(body);
  }

  // Get user notifications
  @Get('user/:userId')
  async getUserNotifications(@Param('userId') userId: string) {
    return this.notificationService.getUserNotifications(userId);
  }

  // Mark as read
  @Patch(':id/read')
  async markAsRead(@Param('id') id: string) {
    return this.notificationService.markAsRead(id);
  }

  // Delete notification
  @Delete(':id')
  async delete(@Param('id') id: string) {
    await this.notificationService.deleteNotification(id);
    return { message: 'Notification deleted successfully' };
  }
}