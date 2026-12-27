import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { ItemsModule } from './items/items.module';

async function bootstrap() {
  const app = await NestFactory.create(ItemsModule);
  await app.listen(3000, '127.0.0.1');
}

void bootstrap();
