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
    isActive: false,
  },
  {
    img: IMAGES.BCH,
    isActive: true,
  },
  {
    img: IMAGES.BNB,
    isActive: false,
  },
  {
    img: IMAGES.BTC,
    isActive: false,
  },
  {
    img: IMAGES.BUSD,
    isActive: false,
  },
  {
    img: IMAGES.ETH,
    isActive: true,
  },
  {
    img: IMAGES.DAI,
    isActive: false,
  },
  {
    img: IMAGES.LTC,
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
            <img src={method.img} alt="payment method" loading="lazy" />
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

