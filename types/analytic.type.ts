import { OrderStatusEnum } from '@/types/order.enum';

export interface AnalysisTotalData {
  status: OrderStatusEnum;
  total_order: number;
  total_product_price: number;
  total_user_service_fee: number;
  total_store_service_fee: number;
  total_deliver_service_fee: number;
  total_user_payment: string;
  total_voucher_value: number;
  total_app_revenue: number;
  total_app_revenue_tax: number;
}

export interface AnalysisTotal {
  total_all_order: number;
  total_all_product_price: number;
  total_used_coin : number;
  total_issued_coin: number;
  total_all_user_payment: number;
  total_all_store_service_fee: number;
  total_all_deliver_service_fee: number;
  total_all_voucher_value: number;
  total_all_app_revenue: number;
  total_all_app_revenue_tax : number;
  all: AnalysisTotalData[];
}

export interface AnalysisStore {
  total_all_order: number;
  total_all_product_tax : number;
  total_all_product_price: number;
  total_all_store_revenue: number;
  total_all_store_service_fee: number;
  total_all_voucher_value: number;
  all: AnalysisStoreData[];
}


export interface AnalysisStoreData {
  status: OrderStatusEnum;
  total_product_tax: number;
  total_app_revenue: number;
  total_deliver_service_fee: number;
  total_order: number;
  total_product_price: number;
  total_store_service_fee: number;
  total_user_payment: number;
  total_voucher_value: number;
  total_store_revenue: number;
  total_user_service_fee: number;
}


export interface AnalysisDeliver{
  phone: string;
  full_name : string;
  total_all_income: number;
  total_all_income_tax: number;
  total_all_order: number;
  total_all_order_delivered: number;
  total_all_order_canceled: number;
  total_all_deliver_point: number;
  data: AnalysisDeliverData[];
}

export interface AnalysisDeliverData {
  id: number;
  full_name: string;
  phone: string;
  point: number;
  total_orders: number;
  total_income_tax: number;
  total_order_delivered: number;
  total_order_canceled: number;
  total_order_not_take: number;
  total_income: number;
}



export interface ChartData {
  status: string;
  orders: number;
  fill: string;
}



export interface ExportExcelResponse {
  success: boolean;
  data: Blob;
  isServerError?: boolean;
  message: string;
}

