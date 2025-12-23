import { InstagramMediaDto } from './instagram-media.dto';

export class InstagramProfileDto {
  username: string;
  name: string;
  biography: string;
  followers_count: number;
  follows_count: number;
  media_count: number;
  profile_picture_url: string;
  media: InstagramMediaDto[];
}
