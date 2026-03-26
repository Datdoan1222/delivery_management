import { IBaseEntity } from '@/types/global.type';
import { IArea } from '@/types/area';
import { RoleEnum } from '@/lib/enums/role';
import { IStore } from '@/types/store.type';

export enum GenderEnum {
  MALE = 'MALE',
  FEMALE = 'FEMALE',
  OTHER = 'OTHER',
}



export interface IUser extends IBaseEntity {
  phone: string;
  stores : IStore[]
  fullName: string;
  email: string;
  role: RoleEnum;
  gender: GenderEnum;
  dateOfBirth: string;
  isLocked: boolean;
  areaId?: number;
  avatar: string;
  area: IArea;
}

export interface CreateUserResponse {
  success: boolean;
  message: string;
  isServerError?: boolean;
}


