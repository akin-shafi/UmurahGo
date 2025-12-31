import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Package } from './package.entity';

@Injectable()
export class PackagesService {
  constructor(
    @InjectRepository(Package)
    private readonly packageRepository: Repository<Package>,
  ) {}

  // Create a package
  async createPackage(data: Partial<Package>): Promise<Package> {
    const newPackage = this.packageRepository.create(data);
    return this.packageRepository.save(newPackage);
  }

  // Get all packages
  async findAll(): Promise<Package[]> {
    return this.packageRepository.find();
  }

  // Get a single package
  async findById(id: string): Promise<Package> {
    const pkg = await this.packageRepository.findOne({ where: { id } });
    if (!pkg) {
      throw new NotFoundException(`Package with ID ${id} not found`);
    }
    return pkg;
  }

  // Update package
  async updatePackage(id: string, updates: Partial<Package>): Promise<Package> {
    const pkg = await this.findById(id);
    Object.assign(pkg, updates);
    return this.packageRepository.save(pkg);
  }

  // Delete package
  async deletePackage(id: string): Promise<void> {
    const result = await this.packageRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Package with ID ${id} not found`);
    }
  }

  // Set booking period (open/close)
  async setBookingPeriod(id: string, startDate: Date, endDate: Date, open: boolean): Promise<Package> {
    const pkg = await this.findById(id);
    pkg.bookingStart = startDate;
    pkg.bookingEnd = endDate;
    pkg.bookingOpen = open;
    return this.packageRepository.save(pkg);
  }
}
