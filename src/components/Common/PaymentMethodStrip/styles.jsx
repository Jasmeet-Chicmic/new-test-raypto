import styled from "styled-components";

export const StyledPaymentMethodStrip = styled.div`
  width: 100%;
  border-radius: 18px;
  padding: clamp(16px, 2.5vw, 32px);
  background: linear-gradient(270.86deg, rgba(32, 19, 82, 0.65) -34.88%, rgba(47, 82, 43, 0.65) 11.84%, rgba(32, 36, 31, 0.65) 116.59%, rgba(75, 15, 117, 0.65) 158.08%);
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: clamp(12px, 2vw, 24px);
  text-align: center;
  position: relative;
  border-top:1px solid #387429;
`;

export const PaymentTitle = styled.p`
  font-size: clamp(16px, 2vw, 20px);
  font-weight: 400;
  color: rgba(255, 255, 255, 0.8);
  // letter-spacing: 0.4px;
  margin: 0;

  span {
    color: #7AC753;
    font-weight: 600;
  }
`;

export const Divider = styled.div`
  width: 100%;
  height: 1px;
  background: linear-gradient(
    90deg,
    rgba(122, 217, 86, 0) 0%,
    rgba(122, 217, 86, 0.3) 50%,
    rgba(122, 217, 86, 0) 100%
  );
`;

export const PaymentIcons = styled.div`
  // width: 100%;
  // display: flex;
  // flex-wrap: wrap;
  // justify-content: center;
  // align-items: center;
  // gap: clamp(8px, 2vw, 20px);
`;

export const IconWrapper = styled.div`
  // width: clamp(48px, 7vw, 64px);
  // height: clamp(48px, 7vw, 64px);
  // border-radius: var(--r-50);
  // background: rgba(124, 201, 111, 0.14);
  // border: 1px solid rgba(124, 201, 111, 0.35);
  // display: flex;
  // align-items: center;
  // justify-content: center;
  // transition: transform 0.2s ease, box-shadow 0.2s ease,
  //   background-color 0.2s ease;
  // position: relative;

  &.active {
    // background: rgba(124, 201, 111, 0.22);
    // border-color: rgba(124, 201, 111, 0.8);
    // box-shadow: 0 8px 20px rgba(122, 217, 86, 0.35), inset 0 0 12px rgba(122, 217, 86, 0.35);
    // transform: translateY(-3px);
  }

  &:hover {
    //transform: translateY(-3px);
    //box-shadow: 0 12px 30px rgba(0, 0, 0, 0.35);
  }
  &:hover img{
    // filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.35));
  }

  img {
    // width: clamp(22px, 4vw, 32px);
    // height: clamp(22px, 4vw, 32px);
    object-fit: contain;
    cursor: pointer;
  }
  
`;

