import React from "react";
import NewTableView from "../../home/MainHome/NewTableView";
import {ContentLayout} from "../../home/MainHome/styles";
import {useAppSelector} from "../../../store/hooks";

const MyBetsPage = () => {
 const {isTabletScreen} = useAppSelector((state) => state.ui);

 return (
  <ContentLayout isTabletScreen={isTabletScreen} className="container">
   <div style={{padding: "20px"}}>
    <NewTableView showOnlyMyBets={true} showPagination={true} />
   </div>
  </ContentLayout>
 );
};

export default MyBetsPage;
