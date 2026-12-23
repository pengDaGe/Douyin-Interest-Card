import { Module } from '@nestjs/common';
import { HealthController } from './app.controller';

@Module({
  controllers: [HealthController],
})
export class AppModule {}
