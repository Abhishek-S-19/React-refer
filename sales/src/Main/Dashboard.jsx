import React, { useEffect, useState } from "react";

import "./Dashboard.css";
import {getSalesData,calculateTotalSales,calculateBuyerWithMostSale,calculateTotalCashSale,calculateTotalCreditSale} from './Reports'



function Dashboard() {
const[totalCashSales,setTotalCashSales]=useState(0);
const [totalSales,setTotalSales]=useState(0)
const [totalCreditSales,setTotalCreditSales]=useState(0)
const [mostSalesBuyer,setMostSalesBuyer]= useState({buyerName:'',saleTotal:0})

useEffect(()=>{
  const fetchdata =async()=>{
    const sale = getSalesData();
    setTotalSales(calculateTotalSales(sale));
    setTotalCreditSales(calculateTotalCreditSale(sale));
    setTotalCashSales(calculateTotalCashSale(sale));
    setMostSalesBuyer(calculateBuyerWithMostSale(sale));
  }
  fetchdata();
},[])

  return (
    <div className="dashboard">
      <div className="card">
        <h2>Total Sales</h2>
        <p>{totalSales}</p>
      </div>
      <div className="card">
        <h2>Total Cash Sales</h2>
        <p>{totalCashSales}</p>
      </div>
      <div className="card">
        <h2>Total Credit Sales</h2>
        <p>{totalCreditSales}</p>
      </div>
      <div className="card">
        <h2>Buyer with Most Sales</h2>
        <p>{mostSalesBuyer.buyerName}</p>
        <p>{mostSalesBuyer.saleTotal}</p>
      </div>
    </div>
  );
}

export default Dashboard;
