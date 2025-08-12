using { api_sales_order_srv as sales } from './external/api_sales_order_srv';

service SalesOrderService {
  entity A_SalesOrder as projection on sales.A_SalesOrder;
}