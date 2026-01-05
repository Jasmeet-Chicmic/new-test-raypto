import {Menu, Transition} from "@headlessui/react";
import {Fragment, useState} from "react";
import {useTranslation} from "react-i18next";
import {ReactComponent as ARROW_DOWN} from "../../../assets/images/Arrow-Down.svg?react";
import {ReactComponent as ARROW_UP} from "../../../assets/images/Arrow-Up.svg?react";
import {SearchInput} from "../SearchAndFilters/styles";
import {StyleDropdown} from "./styles";
import IMAGES from "../../../assets/images";
import PropTypes from "prop-types";
const Dropdown = ({
 options,
 label,
 selectedOption,
 onSelectOption,
 hasSearchInput = false,
}) => {
 const {t} = useTranslation();
 const [isOpened, setIsOpened] = useState(false);
 const [searchQuery, setSearchQuery] = useState("");

 const toggleDropdown = () => {
  setIsOpened(!isOpened);
 };

 // Helper function to get translated label
 const getTranslatedLabel = (option) => {
  return option.labelKey ? t(option.labelKey) : option.label;
 };

 const filteredOptions = options.filter((option) =>
  getTranslatedLabel(option).toLowerCase().includes(searchQuery.toLowerCase())
 );

 // Get translated selected option
 const selectedOptionTranslated = options.find(
  (opt) => opt.label === selectedOption
 );
 const displaySelectedOption = selectedOptionTranslated
  ? getTranslatedLabel(selectedOptionTranslated)
  : selectedOption;

 return (
  <StyleDropdown
   w-56
   className={`block top-16 text-right ${hasSearchInput ? "with-search" : ""}`}
  >
   <Menu as="div" className="relative inline-block text-left">
    <div className="dropdown-button-container">
     <Menu.Button className="dropdown-button" onClick={toggleDropdown}>
      {label}: <span className="provider-text">{displaySelectedOption}</span>
      <span style={{marginLeft: "6px"}}>
       {isOpened ? <ARROW_UP /> : <ARROW_DOWN />}
      </span>
     </Menu.Button>
    </div>
    <Transition
     as={Fragment}
     enter="transition ease-out duration-100"
     enterFrom="transform opacity-0 scale-95"
     enterTo="transform opacity-100 scale-100"
     leave="transition ease-in duration-75"
     leaveFrom="transform opacity-100 scale-100"
     leaveTo="transform opacity-0 scale-95"
    >
     <Menu.Items className="dropdown-container options-container absolute right-0 mt-2 w-56 origin-top-right rounded-md focus:outline-none">
      {hasSearchInput && (
       <div className="search-icon-drop relative">
        <div className="searchbar-icon">
         <img
          loading="lazy"
          src={IMAGES.SearchIcon}
          width={16}
          height={16}
          alt="search"
         />
        </div>
        <SearchInput
         type="text"
         placeholder={t("dropdown.searchPlaceholder")}
         value={searchQuery}
         onChange={(e) => setSearchQuery(e.target.value)}
        />
       </div>
      )}
      {filteredOptions.length === 0 ? (
       <div className="no-results">{t("dropdown.noResults")}</div>
      ) : (
       <div className="options-list">
        {filteredOptions.map((option, index) => (
         <Menu.Item key={index}>
          <button
           className={`option ${
            option.label === selectedOption
             ? "active-option !text-[#7ac753]"
             : ""
           } group flex w-full items-center rounded-md px-2 py-2 text-sm`}
           onClick={() => {
            onSelectOption(option.label);
            toggleDropdown();
           }}
          >
           {getTranslatedLabel(option)}
          </button>
         </Menu.Item>
        ))}
       </div>
      )}
     </Menu.Items>
    </Transition>
   </Menu>
  </StyleDropdown>
 );
};

Dropdown.propTypes = {
 options: PropTypes.arrayOf(
  PropTypes.shape({
   value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
   label: PropTypes.string.isRequired,
  })
 ).isRequired,
 label: PropTypes.string.isRequired,
 selectedOption: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
 onSelectOption: PropTypes.func.isRequired,
 hasSearchInput: PropTypes.bool,
};
export default Dropdown;
