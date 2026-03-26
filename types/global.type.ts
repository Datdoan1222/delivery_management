export interface IBaseEntity {
  id: number;
  createdAt: string;
  updatedAt: string;
}

export interface IMetaResType {
  limit: number;
  currentPage: number;
  nextPage?: boolean;
  previousPage?: boolean;
  totalRecords: number;
  totalPages: number;
}
export interface IPaginationOrderRes<T> {
  data: T[];
  pagination: IMetaResType;
  totalOrders: number;
  totalOrdersAccepted: number;
  totalOrdersCancelled: number;
  totalOrdersDelivered: number;
  totalOrdersDelivering: number;
  totalOrdersPending: number;
}

export interface IPaginationRes<T> {
  data: T[];
  pagination: IMetaResType;
}
