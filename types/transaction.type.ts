import { Bank } from '@/types/bank.type';
import { Driver } from '@/types/driver.type';
import { IBaseEntity } from '@/types/global.type';
import { IManager, TransactionTypeEnum } from '@/types/manager.type';
import { TransactionStatusEnum } from '@/types/transaction-status.enum';
import { IArea } from '@/types/area';

export interface Transaction extends IBaseEntity {
  type: TransactionTypeEnum;
  amount: number;
  status: TransactionStatusEnum;
  approvedBy: number;
  role: string;
  areaId: number;
  deliverId?: number;
  managerId?: number;
  manager?: IManager;
  deliver?: Driver;
  bank: Bank;
}


export interface TransactionLog extends IBaseEntity {
  type: TransactionTypeEnum;
  point: number;
  description: string;
  area : IArea;
}


export interface AcceptDepositResponse {
  success: boolean;
  message: string;
  isServerError?: boolean;
}

export type RejectDepositResponse = AcceptDepositResponse