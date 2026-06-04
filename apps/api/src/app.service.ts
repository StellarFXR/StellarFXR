import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getRoot(): string {
    return 'StellarFXR API is running';
  }

  getHealth(): { status: string; service: string } {
    return {
      status: 'ok',
      service: 'stellarfxr-api',
    };
  }
}
