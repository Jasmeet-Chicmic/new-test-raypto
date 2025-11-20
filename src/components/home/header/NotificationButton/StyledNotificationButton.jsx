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
    border-radius: 50%;
    background: #57ff74;
    border: 1px solid #07130b;
  }
`;

export const StyledNotificationPanel = styled.div`
  position: absolute;
  top: 54px;
  right: 0;
  width: 290px;
  max-height: 80vh;
  background: linear-gradient(180deg, rgba(15, 39, 25, 0.96) 0%, rgba(5, 12, 10, 0.96) 100%);
  border-radius: 26px;
  border: 1px solid rgba(94, 255, 152, 0.18);
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.45);
  padding: 16px;
  z-index: 20;
  display: flex;
  flex-direction: column;

  .panel-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;

    .title {
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 600;
      color: #f3ffe6;
    }

    .panel-actions {
      display: flex;
      gap: 12px;

      button {
        background: none;
        border: none;
        font-size: 0.75rem;
        color: #9fe38f;
        cursor: pointer;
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
  background: ${({ $type }) =>
    $type === "deposit"
      ? "linear-gradient(135deg, rgba(129, 255, 118, 0.22), rgba(10, 26, 15, 0.75))"
      : "linear-gradient(135deg, rgba(118, 199, 255, 0.18), rgba(8, 19, 22, 0.8))"};
  border: 1px solid rgba(129, 255, 118, 0.18);
  border-radius: 18px;
  padding: 12px 14px;
  margin-bottom: 10px;

  .card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 6px;

    .icon {
      width: 28px;
      height: 18px;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.08);
      display: flex;
      align-items: center;
      justify-content: center;

      span {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: ${({ $type }) => ($type === "deposit" ? "#84ff6c" : "#ffbd4c")};
      }
    }

    .time {
      font-size: 0.72rem;
      color: #b6d9bf;
    }
  }

  .card-content {
    strong {
      display: block;
      font-size: 0.9rem;
      margin-bottom: 4px;
    }

    p {
      font-size: 0.8rem;
      color: #cadad0;
      line-height: 1.3;
    }
  }
`;

