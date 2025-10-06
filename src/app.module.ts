import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConsumerModule } from './consumer/consumer.module';
import { AccountNotebook } from './consumer/entity/account_notebook';

@Module({
  imports: [ConsumerModule,
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'javegabz',
      password: 'virtual01',
      database: 'postgresdatabase',
      entities: [AccountNotebook],
      synchronize: true, // solo para desarrollo
    }),

  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
