import { Controller, Logger } from '@nestjs/common';
import { ConsumerService } from './consumer.service';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { AccountNotebook } from './entity/account_notebook';
import { Body } from '@nestjs/common';

@Controller()
export class ConsumerController {
    constructor(private readonly consumerService: ConsumerService) { }



    @MessagePattern({ cmd: "createNotebookEntry" })
    create(@Body() data: Partial<AccountNotebook>) {
        if (!data.account_id_creditor) {
            throw new Error('account_id_creditor is required');
        }
        if (!data.account_id_debtor) {
            throw new Error('account_id_debtor is required');
        }
        if (!data.user_id_creditor) {
            throw new Error('user_id_creditor is required');
        }
        if (!data.user_id_debtor) {
            throw new Error('user_id_debtor is required');
        }
        if (!data.amount) {
            throw new Error('amount is required');
        }
        return this.consumerService.createNotebookEntry(data);
    }

}