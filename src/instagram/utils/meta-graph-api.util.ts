import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { MetaGraphApiResponse } from '../interfaces/meta-api-response.interface';

export interface MetaGraphApiConfig {
  accessToken: string;
  apiVersion?: string;
  baseUrl?: string;
}

interface MetaApiError {
  error?: {
    message?: string;
  };
}

export class MetaGraphApiUtil {
  private readonly axiosInstance: AxiosInstance;
  private readonly accessToken: string;

  constructor(config: MetaGraphApiConfig) {
    this.accessToken = config.accessToken;
    const apiVersion = config.apiVersion || 'v24.0';
    const baseUrl = config.baseUrl || 'https://graph.facebook.com';

    this.axiosInstance = axios.create({
      baseURL: `${baseUrl}/${apiVersion}`,
      timeout: 30000,
    });
  }

  async getBusinessDiscovery(
    igBusinessAccountId: string,
    username: string,
    mediaLimit: number = 15,
  ): Promise<MetaGraphApiResponse> {
    const fields = this.buildBusinessDiscoveryFields(username, mediaLimit);

    try {
      const response: AxiosResponse<MetaGraphApiResponse> =
        await this.axiosInstance.get(`/${igBusinessAccountId}`, {
          params: {
            fields,
            access_token: this.accessToken,
          },
        });

      return response.data;
    } catch (error) {
      if (axios.isAxiosError<MetaApiError>(error)) {
        const errorMessage =
          error.response?.data?.error?.message || error.message;
        throw new Error(`Meta API Error: ${errorMessage}`);
      }
      throw error;
    }
  }

  private buildBusinessDiscoveryFields(
    username: string,
    mediaLimit: number,
  ): string {
    const childrenFields = ['id', 'media_type', 'media_url'].join(',');

    const mediaFields = [
      'id',
      'caption',
      'media_type',
      'media_url',
      'permalink',
      'like_count',
      'comments_count',
      'timestamp',
      `children{${childrenFields}}`,
    ].join(',');

    const profileFields = [
      'username',
      'name',
      'biography',
      'followers_count',
      'follows_count',
      'media_count',
      'profile_picture_url',
      `media.limit(${mediaLimit}){${mediaFields}}`,
    ].join(',');

    return `instagram_business_account{business_discovery.username(${username}){${profileFields}}}`;
  }
}
