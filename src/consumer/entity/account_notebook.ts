import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity({ name: 'account_notebook' })
export class AccountNotebook {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  account_id_creditor: string;

  @Column('uuid')
  account_id_debtor: string;

  @Column('uuid')
  user_id_creditor: string;

  @Column('uuid')
  user_id_debtor: string;

  @Column({ type: 'varchar', nullable: true })
  document_number_creditor: string;

  @Column({ type: 'money' })
  amount: string;

  @Column({ type: 'varchar', default: 'CREATED' })
  status: string;

  @Column({ type: 'varchar', nullable: true })
  id_transaction: string;

  @CreateDateColumn({ type: 'timestamp', default: () => 'now()' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamp', default: () => 'now()' })
  update_at: Date;

  @Column({ type: 'varchar', length: 40, nullable: true })
  id_transaction_pay_shopkeeper: string;

  @Column({ type: 'varchar', length: 40, nullable: true })
  status_by_pay_shopkeeper: string;
  
  @Column({ type: 'integer', nullable: true })
    insertion_order: number;
}