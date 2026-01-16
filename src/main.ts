import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as express from 'express';
import { join } from 'path';



async function bootstrap() {
  const app = await NestFactory.create(AppModule);
   app.enableCors({
    origin: ['http://localhost:3000'],
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
  });
    app.use('/uploads', express.static(join(__dirname, '..', 'uploads')));

await app.listen(Number(process.env.APP_PORT));
  console.log(`🚀 Server running on http://localhost:${process.env.APP_PORT}`);

}
bootstrap();
