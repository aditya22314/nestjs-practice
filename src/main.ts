import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule); // outputs a app object which follows INESTapplciation interface
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
