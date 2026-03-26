import { IManager } from "./manager.type";

export interface LoginResData {
  accessToken: string;
  refreshToken: string;
  expires: number;
  role: string;
  areaId?: number;
}

export interface LoginActionResponse {
  success: boolean;
  message: string;
  callbackUrl?: string;
}


export type IProfile = IManager
