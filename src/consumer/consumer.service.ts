import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { AccountNotebook } from './entity/account_notebook';



@Injectable()
export class ConsumerService {
    private readonly logger = new Logger(ConsumerService.name);
      constructor(
            @InjectRepository(AccountNotebook)
            private notebookRepo: Repository<AccountNotebook>,
            private dataSource: DataSource,
            
        ) {}

/*
    async createNotebookEntry(data: Partial<AccountNotebook>): Promise<AccountNotebook> {
        const newEntry = this.notebookRepo.create(data);
        return await this.notebookRepo.save(newEntry);
     }
        */
/*
     async createNotebookEntry(data: Partial<AccountNotebook>): Promise<any> {
        try {
            const newEntry = this.notebookRepo.create(data);
            const savedEntry = await this.notebookRepo.save(newEntry);
            
            this.logger.log(`Notebook entry created successfully with ID: ${savedEntry.id}`);
            
            return {
                statusCode: HttpStatus.OK,
                message: 'Notebook entry created successfully',
                data: savedEntry
            };
        } catch (error) {
            this.logger.error(`Failed to create notebook entry: ${error.message}`);
            
            throw new HttpException({
                statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
                message: 'Failed to create notebook entry',
                error: error.message
            }, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }*/

async createNotebookEntry(data: Partial<AccountNotebook>): Promise<any> {
    try {
        const result = await this.dataSource.transaction(async manager => {
            // 1. First get the max value without FOR UPDATE
            const maxResult = await manager.query(
                `SELECT COALESCE(MAX(insertion_order), 0) AS max_order
                FROM account_notebook
                WHERE account_id_creditor = $1`,
                [data.account_id_creditor]
            );

            const nextOrder = maxResult[0].max_order + 1;

            // 2. Insert the record with the calculated order
            const entry = manager.create(AccountNotebook, {
                ...data,
                insertion_order: nextOrder,
                status: 'CREATED',
                created_at: new Date(),
                update_at: new Date()
            });

            const saved = await manager.save(entry);
            return saved;
        });

        this.logger.log(`Notebook entry created successfully with ID: ${result.id}`);
        
        return {
            statusCode: HttpStatus.OK,
            message: 'Notebook entry created successfully',
            data: result
        };

    } catch (error) {
        this.logger.error(`Failed to create notebook entry: ${error.message}`);
        
        throw new HttpException({
            statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
            message: 'Failed to create notebook entry',
            error: error.message
        }, HttpStatus.INTERNAL_SERVER_ERROR);
    }
}
}