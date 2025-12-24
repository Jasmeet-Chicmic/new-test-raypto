import styled from "styled-components";

export const StyledBalanceListContainer = styled.div`
 display: flex;
 flex-direction: column;
 gap: 16px;
 width: 100%;

 .search-bar {
  display: flex;
  align-items: center;
  background: rgba(22, 21, 23, 0.5);
  border: 1px solid rgba(74, 175, 39, 0.5);
  border-radius: 6px;
  height: 45px;
  padding: 0 12px;

  input {
   flex: 1;
   border: none;
   background: transparent;
   color: #7ac753;
   padding: 0.45rem 0.75rem;
   font-size: 0.9rem;
   outline: none;

   &::placeholder {
    color: rgba(122, 199, 83, 0.5);
   }
  }

  button {
   border: none;
   background: transparent;
   padding: 0.35rem 0.6rem;
   cursor: pointer;
   display: inline-flex;
   align-items: center;
   justify-content: center;
  }
 }

 .currency-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 12px;
  width: 100%;
 }
`;

export const StyledBalanceRow = styled.div`
 display: flex;
 align-items: center;
 justify-content: space-between;
 background: #00000082;
 border: 1px solid rgba(53, 84, 33, 0.3);
 border-radius: 8px;
 padding: 12px 16px;
 transition: all 0.2s ease;

 &:hover {
  background: #00000082;
  border-color: rgba(74, 175, 39, 0.5);
 }

 .token-info {
  display: flex;
  align-items: center;
  gap: 12px;

  img {
   width: 24px;
   height: 24px;
   object-fit: contain;
  }

  .token-details {
   display: flex;
   flex-direction: column;

   .token-code {
    color: #e9ffe6;
    font-weight: 600;
    font-size: 14px;
   }
  }
 }

 .balance-info {
  display: flex;
  flex-direction: column;
  align-items: flex-end;

  .amount {
   color: #7ac753;
   font-weight: 600;
   font-size: 15px;
  }
 }
`;
