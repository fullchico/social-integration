import { Controller, Get, Query } from '@nestjs/common';
import { InstagramService } from './instagram.service';
import { GetProfileDto, InstagramProfileDto } from './dto';

@Controller('instagram')
export class InstagramController {
  constructor(private readonly instagramService: InstagramService) {}

  @Get('profile')
  async getProfile(
    @Query() query: GetProfileDto,
  ): Promise<InstagramProfileDto> {
    return this.instagramService.getCreatorProfile(
      query.username,
      query.limit || 15,
    );
  }
}
