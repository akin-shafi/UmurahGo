import { Controller, Get, Put, Body, Param, Patch } from '@nestjs/common';
import { ProfileService } from './profile.service';

@Controller('profile')
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  // Get profile
  @Get(':userId')
  async getProfile(@Param('userId') userId: string) {
    return this.profileService.getProfile(userId);
  }

  // Update profile
  @Put(':userId')
  async updateProfile(
    @Param('userId') userId: string,
    @Body() updates: Partial<{ email: string; role: string }>
  ) {
    return this.profileService.updateProfile(userId, updates);
  }

  // Change password
  @Patch(':userId/password')
  async changePassword(
    @Param('userId') userId: string,
    @Body() body: { currentPassword: string; newPassword: string }
  ) {
    return this.profileService.changePassword(userId, body.currentPassword, body.newPassword);
  }
}