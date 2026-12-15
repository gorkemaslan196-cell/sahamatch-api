import { Module } from '@nestjs/common';
import { HealthController } from './health/health.controller';
import { RoomsController } from './rooms/rooms.controller';
import { GiftsController } from './gifts/gifts.controller';

@Module({ controllers: [HealthController, RoomsController, GiftsController] })
export class AppModule {}
