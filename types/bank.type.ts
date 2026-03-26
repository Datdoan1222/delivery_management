import { IBaseEntity } from '@/types/global.type';

export interface Bank extends IBaseEntity{
    accountName: string;
    accountNumber: string;
    nameBank: string;
}