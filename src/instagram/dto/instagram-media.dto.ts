export class InstagramMediaDto {
  id: string;
  caption?: string;
  media_type: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
  media_url: string;
  permalink: string;
  like_count?: number;
  comments_count?: number;
  timestamp: string;
}
