import { Controller, Get, Post, ServiceUnavailableException } from '@nestjs/common';

@Controller('rtc')
export class RoomsController {
  @Get('config')
  config() {
    return {
      provider: 'LiveKit',
      url: process.env.LIVEKIT_URL || 'ws://localhost:7880',
      configured: Boolean(process.env.LIVEKIT_API_KEY && process.env.LIVEKIT_API_SECRET),
      tokenEndpoint: '/api/v1/rtc/token',
      enabled: false,
      note: 'Token issuance remains disabled until authenticated identity and room-role guards are implemented.',
    };
  }

  @Post('token')
  createToken(): never {
    throw new ServiceUnavailableException(
      'RTC token issuance is disabled. Implement authenticated user identity, room authorization and rate limits before enabling it.',
    );
  }
}
