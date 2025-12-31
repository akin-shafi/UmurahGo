import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { PackagesService } from './packages.service';
import { Package } from './package.entity';

@Controller('packages')
export class PackagesController {
  constructor(private readonly packagesService: PackagesService) {}

  @Post()
  async create(@Body() body: Partial<Package>): Promise<Package> {
    return this.packagesService.createPackage(body);
  }

  @Get()
  async findAll(): Promise<Package[]> {
    return this.packagesService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Package> {
    return this.packagesService.findById(id);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updates: Partial<Package>,
  ): Promise<Package> {
    return this.packagesService.updatePackage(id, updates);
  }

  @Delete(':id')
  async delete(@Param('id') id: string): Promise<{ message: string }> {
    await this.packagesService.deletePackage(id);
    return { message: 'Package deleted successfully' };
  }

  @Put(':id/booking-period')
  async setBookingPeriod(
    @Param('id') id: string,
    @Body() body: { startDate: string; endDate: string; open: boolean },
  ): Promise<Package> {
    const startDate = new Date(body.startDate);
    const endDate = new Date(body.endDate);

    // Basic validation
    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
      throw new Error('Invalid date format. Use ISO date strings (e.g., "2025-12-01T00:00:00Z")');
    }

    return this.packagesService.setBookingPeriod(id, startDate, endDate, body.open);
  }
}
