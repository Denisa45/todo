import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ✅ Set global prefix → routes will start with /api
  app.setGlobalPrefix('api');

  // ✅ Enable CORS so your Angular frontend (http://localhost:4200) can call the backend
  app.enableCors({
    origin: ['http://localhost:4200'],
    credentials: true,
  });

  // ✅ Start the server
  await app.listen(process.env.PORT ?? 3000);
  console.log('🚀 Server running on http://localhost:3000/api');
}

bootstrap();
