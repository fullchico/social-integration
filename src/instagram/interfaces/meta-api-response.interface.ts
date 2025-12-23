export interface MetaMediaChildResponse {
  id: string;
  media_type: 'IMAGE' | 'VIDEO';
  media_url: string;
}

export interface MetaMediaResponse {
  id: string;
  caption?: string;
  media_type: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
  media_url: string;
  permalink: string;
  like_count?: number;
  comments_count?: number;
  timestamp: string;
  children?: {
    data: MetaMediaChildResponse[];
  };
}

export interface MetaBusinessDiscoveryResponse {
  username: string;
  name: string;
  biography?: string;
  followers_count: number;
  follows_count: number;
  media_count: number;
  profile_picture_url: string;
  media?: {
    data: MetaMediaResponse[];
  };
}

export interface MetaGraphApiResponse {
  instagram_business_account?: {
    business_discovery?: MetaBusinessDiscoveryResponse;
  };
}
