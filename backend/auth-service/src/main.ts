import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { json } from 'express';
import * as admin from 'firebase-admin';
import { ConfigService } from '@nestjs/config';
import pinoHttp, { ReqId } from 'pino-http';
import * as cookieParser from 'cookie-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });
  const config = app.get(ConfigService);

  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, transform: true, forbidUnknownValues: true }),
  );
  app.use(json({ limit: '1mb' }));
  app.use(cookieParser());
  app.use(
    pinoHttp({
      genReqId: (req): ReqId => (req.headers['x-request-id'] as string) || `${Date.now()}-${Math.random()}`,
      transport: process.env.NODE_ENV !== 'production' ? { target: 'pino-pretty' } : undefined,
    }),
  );

  const projectId = config.get<string>('firebase.projectId');
  const clientEmail = config.get<string>('firebase.clientEmail');
  const privateKey = config.get<string>('firebase.privateKey');
  if (projectId && clientEmail && privateKey && !admin.apps.length) {
    admin.initializeApp({
      credential: admin.credential.cert({ projectId, clientEmail, privateKey }),
    });
  }

  const port = config.get<number>('app.port') || 3001;
  await app.listen(port);
}
bootstrap();
