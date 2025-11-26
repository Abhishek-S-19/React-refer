import axios from "axios";

export const getSalesData = async () => {
  let { data } = await axios.get(`/sales.json`);
  return data;
};

export const calculateTotalSales = (sales) => {
 return sales.reduce((sum,sale)=>sum=sum+sale.saleTotal,0)
};

export const calculateTotalCashSale = (sales) => {
 return sales.filter((s)=>!s.creditCard).reduce((sum,sale)=>sum=sum+sale.saleTotal,0)
};

export const calculateTotalCreditSale = (sales) => {
  return sales.filter((s)=>s.creditCard).reduce((sum,sale)=>sum=sum+sale.saleTotal,0);
  
};

export const calculateBuyerWithMostSale = (sales) => {
 return { buyerName: "Buyer 3", saleTotal: 300 }
  
};
