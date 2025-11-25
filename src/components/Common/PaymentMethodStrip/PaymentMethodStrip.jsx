import React from "react";
import PropTypes from "prop-types";
import {
  StyledPaymentMethodStrip,
  PaymentTitle,
  PaymentIcons,
  IconWrapper,
  Divider,
} from "./styles";
import IMAGES from "../../../assets/images.js";
const dummyPaymentMethods = [
  {
    img: IMAGES.APE,
    img2: IMAGES.APE_ACTIVE,
    isActive: false,
  },
  {
    img: IMAGES.BCH,
    img2: IMAGES.BCH_ACTIVE,
    isActive: false,
  },
  {
    img: IMAGES.BNB,
    img2: IMAGES.BNB_ACTIVE,
    isActive: false,
  },
  {
    img: IMAGES.BTC,
    img2: IMAGES.BTC_ACTIVE,
    isActive: false,
  },
  {
    img: IMAGES.BUSD,
    img2: IMAGES.BUSD_ACTIVE,
    isActive: false,
  },
  {
    img: IMAGES.ETH,
    img2: IMAGES.ETH_ACTIVE,
    isActive: false,
  },
  {
    img: IMAGES.DAI,
    img2: IMAGES.DAI_ACTIVE,
    isActive: false,
  },
  {
    img: IMAGES.LTC,
    img2: IMAGES.LTC_ACTIVE,
    isActive: false,
  },
];

const PaymentMethodStrip = ({
  title = "Deposit with",
  highlight = "Your preferred payment method",
  methods = dummyPaymentMethods,
}) => {
  return (
    <StyledPaymentMethodStrip className="payment-methods">
      <PaymentTitle>
        {title} <span>{highlight}</span>
      </PaymentTitle>

      <Divider  className="separator" />

      <PaymentIcons className="payment-icons">
        {methods.map((method, index) => (
          <IconWrapper
            key={`${method.img}-${index}`}
            className={method.isActive ? "payment-icon active" : "payment-icon"}
          >
            <div className="coin-icon">
              <img src={method.img} alt="payment method" loading="lazy" />
              {method.img2 &&<img src={method.img2} alt="payment method" className="active-img" loading="lazy" />}
            </div>
          </IconWrapper>
        ))}
      </PaymentIcons>
    </StyledPaymentMethodStrip>
  );
};

PaymentMethodStrip.propTypes = {
  title: PropTypes.string,
  highlight: PropTypes.string,
  methods: PropTypes.arrayOf(
    PropTypes.shape({
      img: PropTypes.string.isRequired,
      isActive: PropTypes.bool,
    })
  ),
};

export default PaymentMethodStrip;

