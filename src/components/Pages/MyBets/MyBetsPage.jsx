import React from "react";
import {ContentLayout} from "../../home/MainHome/styles";
import {useAppSelector} from "../../../store/hooks";
import MyBetsTable from "./MyBetsTable";

const MyBetsPage = () => {
 const {isTabletScreen} = useAppSelector((state) => state.ui);

 return (
  <ContentLayout isTabletScreen={isTabletScreen} className="container">
   <div style={{padding: "20px"}}>
    <MyBetsTable />
   </div>
  </ContentLayout>
 );
};

export default MyBetsPage;
