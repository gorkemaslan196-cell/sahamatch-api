import { Controller, Get } from '@nestjs/common';
@Controller('health') export class HealthController { @Get() getHealth(){return {ok:true,service:'sahamatch-api',timestamp:new Date().toISOString()};} }
