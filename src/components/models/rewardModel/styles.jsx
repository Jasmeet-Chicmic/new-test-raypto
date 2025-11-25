import styled from "styled-components";

export const StyledAccountDropdown = styled.div`
  width: 220px;
  padding: 12px 10px;
  background: linear-gradient(270.03deg, rgba(60, 29, 68, 0.15) -154.88%, rgba(60, 29, 68, 0.15) -10.36%, rgba(60, 29, 68, 0.15) 155.58%);
  border: 1px solid #355421;
  box-shadow: 0px 4px 14px rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(30px);
  border-radius: 6px;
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

  .menu-wrapper {
    display: flex;
    flex-direction: column;
    gap: 6px;

    .wallet-address {
      padding: 15px;
      color: #d9f5dc;
      font-size: 13px;
      font-weight: 600;
      margin: -10px -10px 10px;
      background: rgba(64, 124, 56, 0.52);
      border-radius: 6px;
      border-bottom: 1px solid rgba(217, 245, 220, 0.15);
      margin-bottom: 4px;
      display: flex;
      align-items: center;
      gap: 8px;

      img {
        width: 20px;
        height: 20px;
      }
    }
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
    border-radius: 12px;
    background: transparent;
    color: #d9f5dc;
    font-size: 14px;
    font-weight: 600;
    transition: background 0.2s ease, color 0.2s ease;

    &:hover {
      // background: rgba(119, 206, 119, 0.15);
      background: rgba(64, 124, 56, 0.52);
      border-radius: 6px;
      color: #ffffff;
    }
  }

  .menu-option--highlight {
    // background: rgba(64, 124, 56, 0.52);
    border-radius: 6px;
  }

  .menu-icon {
    width: 22px;
    height: 22px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .menu-icon img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  .logout-button .menu-option {
    color: #ffb3b3;
  }
`;

