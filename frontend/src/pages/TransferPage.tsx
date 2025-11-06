import React from "react";
import "../styles/footdle/FootdlePageStyles.css";
import NavCircles from "../components/NavCircles";
import PageTitle from "../components/PageTitle";
import "../styles/TransferPage.css";


const TransferPage: React.FC = () => {
  return (
    <div className="transfer-history-page">
      <PageTitle text="Transfer History" />
      <NavCircles />
      <div className="transfer-history-body">
        
      </div>
    </div>
  );
};

export default TransferPage;
