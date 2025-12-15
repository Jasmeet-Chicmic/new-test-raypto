import styled from "styled-components";

export const StyleNotificationButton = styled.div`
  position: relative;

  .notification-button {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 40px;

    span {
      font-weight: 600;
    }
  }

  .icon-button {
    background: transparent;
    border: none;
    color: #fff;
    cursor: pointer;
    padding: 6px;
  }

  .bell-icon {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: #e6f4d7;
  }

  .indicator {
    position: absolute;
    top: 0;
    right: 0;
    width: 8px;
    height: 8px;
    border-radius: var(--r-50);
    background: #57ff74;
    border: 1px solid #07130b;
  }
`;

export const StyledNotificationPanel = styled.div`
  position: absolute;
  right: 0;
  ${({ $placement }) =>
    $placement === "bottom"
      ? `
        bottom: 54px;
        top: auto;
      `
      : `
        top: 54px;
        bottom: auto;
      `}
  width: 320px;
  max-height: 80vh;
  // background: linear-gradient(180deg, rgba(15, 39, 25, 0.96) 0%, rgba(5, 12, 10, 0.96) 100%);
  // border-radius: 26px;
  // border: 1px solid rgba(94, 255, 152, 0.18);
  // box-shadow: 0 30px 80px rgba(0, 0, 0, 0.45);
  padding: 0 16px 16px;
  z-index: 20;
  display: flex;
  flex-direction: column;

  background: linear-gradient(270.03deg, rgba(17, 95, 0, 0.15) -154.88%, rgba(129, 129, 129, 0.15) -10.36%, rgba(64, 150, 45, 0.15) 155.58%);
  border: 1px solid #355421;
  box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(35px);
  /* Note: backdrop-filter has minimal browser support */
  border-radius: var(--r-sm);

  .panel-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
    flex-direction: column;

    .title {
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 600;
      color: #f3ffe6;
      padding: 15px 20px 15px 0;
      width:100%;
      font-size: 16px;
    }

    .panel-actions {
      display: flex;
      gap: 12px;
      width: 100%;
      justify-content: space-between;
      padding-top: 15px;
      border-top: 1px solid #7ac75352;

      button {
        background: none;
        border: none;
        font-size: 14px;
        font-weight: 600;
        color: #97B588;
        cursor: pointer;
      }
        .new-notification{
          color: #7AC753;
        }
    }
  }

  .notification-list {
    overflow-y: auto;
    padding-right: 4px;
  }

  .footer-cta {
    margin-top: 16px;
    display: flex;
    justify-content: center;

    button {
      border: 1px solid rgba(94, 255, 152, 0.4);
      background: rgba(94, 255, 152, 0.18);
      color: #a7fcb5;
      border-radius: 14px;
      padding: 6px 18px;
      font-size: 0.75rem;
      cursor: pointer;
    }
  }
`;

export const StyledNotificationCard = styled.div`
  // background: ${({ $type }) => $type === "deposit" ? "linear-gradient(135deg, rgba(129, 255, 118, 0.22), rgba(10, 26, 15, 0.75))" : "linear-gradient(135deg, rgba(118, 199, 255, 0.18), rgba(8, 19, 22, 0.8))"};
  // border: 1px solid rgba(129, 255, 118, 0.18);
  border-radius: 13px;
  // padding: 12px 14px;
  margin-bottom: 10px;
  overflow: hidden;
  background: #201e1e57;

  .card-header {
    display: flex;
    background: rgba(64, 124, 56, 0.52);
    border-radius: 13px 13px 0px 0px;
    align-items: center;
    justify-content: space-between;
    padding: 6px 14px;

    .icon {
      width: 10px;
      height: 10px;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.08);
      display: flex;
      align-items: center;
      justify-content: center;

      span {
        width: 6px;
        height: 6px;
        border-radius: var(--r-50);
        background: ${({ $type }) => ($type === "deposit" ? "#84ff6c" : "#ffbd4c")};
      }
    }

    .time {
      font-size: 12px;
      font-weight: 600;
      color: #7AC753;
    }
  }

  .card-content {
    padding: 14px;
    text-align: center;
    background: #201e1e57;

    strong {
      display: block;
      font-size: 15px;
      color:#ffffff;
      font-weight: 600;
      margin-bottom: 4px;
    }

    p {
      font-size: 12px;
      color:#7AC753;
      font-weight: 600;
      line-height: 1.3;
    }
  }
`;

