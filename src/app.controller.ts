import { Controller, Get, UseGuards } from '@nestjs/common';
import { BasicAuthGuard } from './guards/auth.guard';
import { ApiBasicAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('protected')
@Controller('protected')
export class AppController {
  @UseGuards(BasicAuthGuard)
  @ApiBasicAuth() // Shows Basic Auth in Swagger
  @Get()
  getProtected() {
    return { message: 'This is a protected endpoint!' };
  }
}


