import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import Modal from "../Modal";
import CloseButtonModal from "../CloseButtonModal";
import { StyledTabbedModal } from "./styles";
import IMAGES from "../../../assets/images";

const TabbedModal = ({ isOpen, onClose, tabs, defaultTab = 0 }) => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState(defaultTab);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      maxWidth={600}
      className='fairness-tabbed-modal'
    >
      <StyledTabbedModal>
        <div className='tabbed-modal-header p-4'>
          <div className='flex justify-between items-center gap-2 w-full relative'>
            <div className='fairness-title fairness flex gap-2 py-2 px-3'>
              <img loading="lazy" src={IMAGES.MyBets} alt='logo' />
              {t("games.header.fairness")}
            </div>
            <div className='absolute right-4 top-2'>
              <img loading="lazy" src={IMAGES.CloseIcon} alt='close' className="cursor-pointer" onClick={onClose} />
            </div>
          </div>
        </div>

        <div className='tabbed-modal-content'>
          {/* Tabs Header */}
          <div className='tabs-header'>
            {tabs.map((tab, index) => (
              <button
                key={index}
                className={`tab-button focus:outline-none ${activeTab === index ? "active" : ""}`}
                onClick={() => setActiveTab(index)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className='tab-content'>{tabs[activeTab]?.content}</div>
        </div>
      </StyledTabbedModal>
    </Modal>
  );
};

export default TabbedModal;
