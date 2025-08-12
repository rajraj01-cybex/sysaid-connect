const cds = require('@sap/cds');
module.exports = cds.service.impl(async function () {
  const salesOrderAPI = await cds.connect.to('api_sales_order_srv');
  this.on('READ', 'A_SalesOrder', req => {
    return salesOrderAPI.run(req.query);
  });
});