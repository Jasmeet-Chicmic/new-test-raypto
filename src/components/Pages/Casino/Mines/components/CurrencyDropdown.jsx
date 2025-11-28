import React, { Fragment } from "react";
import { Menu, Transition } from "@headlessui/react";
import styled from "styled-components";
import IMAGES from "../../../../../assets/images";


const CURRENCIES = [
    { label: "Bitcoin", icon: IMAGES.bitcoincurrency, value: "BTC" },
    { label: "BNB", icon: IMAGES.bnbcurrency, value: "BNB" },
    { label: "Doge", icon: IMAGES.dogecurrency, value: "DOGE" },
    { label: "Ethereum", icon: IMAGES.ethcurrency, value: "ETH" },
    { label: "Solana", icon: IMAGES.solcurrency, value: "SOL" },
    { label: "TRX", icon: IMAGES.trxcurrency, value: "TRX" },
];

const StyledDropdown = styled.div`
  .dropdown-btn {
    display: flex;
    align-items: center;
    gap: 4px;
    background: transparent;
    border: none;
    cursor: pointer;
    padding: 4px;
    color: white;
    font-size: 14px;
    font-weight: 600;
    min-width: auto;
    
    img {
      width: 24px;
      height: 24px;
    }

    .arrow {
      margin-left: 2px;
      font-size: 10px;
      opacity: 0.7;
    }
  }

  .dropdown-items {
    position: absolute;
    top: 100%;
    left: 0;
    margin-top: 4px;
    // background: linear-gradient(90deg, rgba(87, 142, 74, 0.15) 0%, rgba(123, 130, 122, 0.15) 100%);
    // border: 1px solid #355421;
    background: linear-gradient( 90deg, #232c21 0%, #2a4127 49.52%, #2d4d2a 79.28%, #2c4434 100%);
    border: 1px solid rgba(74, 175, 39, 0.5);
    box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.25);
    backdrop-filter: blur(35px);
    border-radius: 6px;
    padding: 4px;
    z-index: 50;
    min-width: 150px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
  }

  .dropdown-item {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 12px;
    width: 100%;
    text-align: left;
    color: #b1bad3;
    font-size: 14px;
    border-radius: 4px;
    transition: all 0.2s;

    &:hover, &.active {
      background: linear-gradient( 90deg, #232c21 0%, #2a4127 49.52%, #2d4d2a 79.28%, #2c4434 100%);
      color: white;
    }

    img {
      width: 20px;
      height: 20px;
    }
  }
`;

const CurrencyDropdown = ({ selectedValue, onChange }) => {
    const selected = CURRENCIES.find(c => c.value === selectedValue) || CURRENCIES[0];

    return (
        <StyledDropdown>
            <Menu as="div" className="relative inline-block text-left">
                <Menu.Button className="dropdown-btn">
                    <img src={selected.icon} alt={selected.label} />
                    <span className="arrow">▼</span>
                </Menu.Button>
                <Transition
                    as={Fragment}
                    enter="transition ease-out duration-100"
                    enterFrom="transform opacity-0 scale-95"
                    enterTo="transform opacity-100 scale-100"
                    leave="transition ease-in duration-75"
                    leaveFrom="transform opacity-100 scale-100"
                    leaveTo="transform opacity-0 scale-95"
                >
                    <Menu.Items className="dropdown-items">
                        {CURRENCIES.map((currency) => (
                            <Menu.Item key={currency.value}>
                                {({ active }) => (
                                    <button
                                        className={`dropdown-item ${active ? "active" : ""}`}
                                        onClick={() => onChange(currency.value)}
                                    >
                                        <img src={currency.icon} alt={currency.label} />
                                        <span>{currency.label}</span>
                                    </button>
                                )}
                            </Menu.Item>
                        ))}
                    </Menu.Items>
                </Transition>
            </Menu>
        </StyledDropdown>
    );
};

export default CurrencyDropdown;
