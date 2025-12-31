import styled from "styled-components";

export const StyledAccountDropdown = styled.div`
  width: 220px;
  padding: 12px 10px;
  background: linear-gradient(
    270.03deg,
    rgba(60, 29, 68, 0.15) -154.88%,
    rgba(60, 29, 68, 0.15) -10.36%,
    rgba(60, 29, 68, 0.15) 155.58%
  );
  border: 1px solid #355421;
  box-shadow: 0px 4px 14px rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(30px);
  border-radius: var(--r-sm);
  position: absolute;
  right: 0;
  ${({ $placement }) =>
    $placement === "bottom"
      ? `
        bottom: 50px;
        top: auto;
      `
      : `
        top: 50px;
        bottom: auto;
      `}
  z-index: 10;

  .wallet-address-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 16px;
    border-radius: var(--r-sm);
    background: rgba(64, 124, 56, 0.52);
    color: #ffffff;
    font-size: 14px;
    font-weight: 600;
    margin-bottom: 6px;

    .wallet-address {
      flex-grow: 1;
      text-align: right;
      overflow: hidden;
      padding:5px 10px;
      text-overflow: ellipsis;
      white-space: nowrap;
      background: transparent;
    }
  }

  .menu-wrapper {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .menu-link {
    text-decoration: none;
    border: none;
    background: transparent;
    padding: 0;
    cursor: pointer;
    width: 100%;
  }

  .menu-option {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    padding: 10px 14px;
    border-radius: var(--r-md);
    background: transparent;
    color: #d9f5dc;
    font-size: 14px;
    font-weight: 600;
    transition: background 0.2s ease, color 0.2s ease;

    &:hover {
      background: rgba(64, 124, 56, 0.52);
      border-radius: var(--r-sm);
      color: #ffffff;
    }
  }

  .menu-option--highlight {
    border-radius: var(--r-sm);
  }

  .menu-icon {
    width: 22px;
    height: 22px;
    display: flex;
    align-items: center;
    justify-content: center;

    img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
  }
  .menu-label{
    text-align: center;
    display: flex;
    align-items: center;
    justify-content: flex-start;
    width: 100%;
  }

  .logout-button .menu-option {
    color: #ffb3b3;
  }

  /* Previous dark variant retained for reference:
  width: 200px;
  height: 430px;
  padding: 16px 14px;
  background: #1f2330;
  box-shadow: 0px 5px 8px rgba(0, 0, 0, 0.25);
  display: flex;
  flex-direction: column;
  gap: 12px;
  color: #e2e7ef;
  */
`;

