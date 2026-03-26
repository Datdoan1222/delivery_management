import { IBaseEntity } from '@/types/global.type';
import { IArea } from '@/types/area';
import { RoleEnum } from '@/lib/enums/role';

export interface IManager extends IBaseEntity {
  username: string;
  password: string;
  areaId: number;
  area: IArea ;
  role: RoleEnum;
  phone: string;
  name: string;
  code: string;
  point: number;
  parent?: string;
}

export enum TransactionTypeEnum {
  DEPOSIT = 'DEPOSIT',
  WITHDRAW = 'WITHDRAW',
}

export interface PointTransactionResponse {
  success: boolean;
  message: string;
  isServerError?: boolean;
}

export interface UpdateManagerResponse {
  success: boolean;
  message: string;
  isServerError?: boolean;
}


export interface AddPointManagerResponse {
  success: boolean;
  message: string;
  isServerError?: boolean;
}


export interface CreateManagerResponse {
  success: boolean;
  message: string;
  isServerError?: boolean;
}



