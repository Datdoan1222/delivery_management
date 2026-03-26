import { IArea } from '@/types/area';
import { IBaseEntity } from '@/types/global.type';
import { RoleEnum } from '@/lib/enums/role';
import { GenderEnum } from '@/types/gender.enum';

export interface AddDriverPointResponse {
  success: boolean;
  message: string;
  isServerError?: boolean;
}

export interface Driver extends IBaseEntity {
  areaId: number;
  idCard: string;
  phone: string;
  fullName: string;
  email: string;
  avatar: string;
  dateOfBirth: string;
  role: RoleEnum;
  gender: GenderEnum;
  location: {
    address: string;
  };
  point: number;
  orderCountInDay: number;
  incomeInDay: boolean;
  status: boolean;
  banks: [
    {
      id: number;
      nameBank: string;
      accountNumber: string;
      accountName: string;
    },
  ];
  area: IArea;
  activated: true;
}

export interface ChangeDriverStatusData {
  driverId: number;
  status: boolean;
}


export interface ChangeDriverStatusResponse {
  success: boolean;
  isServerError?: boolean;
  message?: string;
}


export interface CreateDriverResponse {
  success: boolean;
  message: string;
  isServerError?: boolean;
}


export interface ChangePasswordResponse {
  success: boolean;
  message: string;
  isServerError?: boolean;
}

export interface UpdateInfoDriverResponse {
  success: boolean;
  message: string;
  isServerError?: boolean;
}