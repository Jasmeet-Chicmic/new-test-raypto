import styled from "styled-components";

export const StyledPageLayout = styled.div`
  padding-left: 0;
  display: flex;
  flex-direction: column;
  min-height: calc(100vh - 65px);
  // justify-content: space-between;
  transition: all 250ms ease 0s;
  margin-top: 70px;

  @media (min-width: 1024px) {
    padding-left: ${({ isSidebarOpen }) => (isSidebarOpen ? "256px" : "72px")};
    padding-right: ${({ isChatBoxOpen, isChatBoxCollapsed }) =>
      isChatBoxOpen ? (isChatBoxCollapsed ? "248px" : "253px") : "0"};
  }

  @media screen and (min-width:1025px) and (max-width:1440px) {
      padding-left: 72px !important;
      padding-right: 0 !important;
  }

  .background-overlay {
    position: fixed;
    z-index: 99;
    top: 0px;
    left: 0px;
    width: 100%;
    height: 100%;
    background: rgba(20, 23, 34, 0.75);
  }
`;

export const ContentLayout = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  margin: 0px auto;
  width: 100%;
  // padding: ${({ isTabletScreen }) => isTabletScreen ? "16px 16px 24px" : "24px 24px 48px"};
  // max-width: 1170px;
  // background: #1a1d29;
`;

export const SportsContentLayout = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 100%;
  flex: 1;
  // padding: ${({ isTabletScreen }) => isTabletScreen ? "16px 16px 24px" : "24px 24px 48px"};
  // background: #1a1d29;
`;

