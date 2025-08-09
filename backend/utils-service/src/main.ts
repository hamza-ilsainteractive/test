import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { json } from 'express';
import * as cookieParser from 'cookie-parser';
import pinoHttp from 'pino-http';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  app.use(json({ limit: '1mb' }));
  app.use(cookieParser());
  app.use(pinoHttp({ transport: process.env.NODE_ENV !== 'production' ? { target: 'pino-pretty' } : undefined }));
  await app.listen(process.env.PORT ?? 3004);
}
bootstrap();
