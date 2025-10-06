import { Module, Logger } from '@nestjs/common';
import { ConsumerService } from './consumer.service'
import { ConsumerController } from './consumer.controller';
import { HttpModule } from '@nestjs/axios';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AccountNotebook } from './entity/account_notebook';


@Module({
  controllers: [ConsumerController],
  providers: [ConsumerService],
  imports: [ HttpModule , TypeOrmModule.forFeature([AccountNotebook])]

})
export class ConsumerModule { }