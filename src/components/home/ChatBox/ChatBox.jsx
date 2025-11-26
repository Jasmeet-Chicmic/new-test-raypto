//assets
import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import DOMPurify from "dompurify";
import { ReactComponent as MSG } from "../../../assets/images/Frame (31).svg?react";
import { ReactComponent as CANDLE_ICON } from "../../../assets/images/Frame (32).svg?react";
import { ReactComponent as ARROW_DOWN } from "../../../assets/images/Frame (33).svg?react";
import { ReactComponent as COLLAPSE } from "../../../assets/images/Frame (34).svg?react";
import { ReactComponent as CROSS } from "../../../assets/images/Frame (35).svg?react";
import { ReactComponent as SETTINGS } from "../../../assets/images/Frame (36).svg?react";
import EMOJI from "../../../assets/images/IMAGE (43).png";
import RANK_ICON from "../../../assets/images/rank-icon-gold.png";
import EmojiPicker from "emoji-picker-react";
import Select from "react-select";
import countryList from "react-select-country-list";
import CryptoFuturesCoins from "../../Common/CryptoFuturesCoins/CryptoFuturesCoins";
import CardMessage from "./CardMessage";
import {
  ImagePart,
  MessageInput,
  StyledChatBoxContainer,
  StyledIconSection,
  SwitchContainer,
  StyledRulesModalOverlay,
} from "./styles";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { setChatBoxCollapsed } from "../../../store/slices/uiSlice";
import IMAGES from "../../../assets/images";

const CHAT_RULES = [
  "Don't spam or use excessive capital letters when chatting.",
  "Don't harass or be offensive to other users or staff.",
  "Don't share personal information (including socials) of you or other players.",
  "Don't beg or ask for loans, rains, or tips.",
  "Don't use alternative accounts on chat. This is forbidden.",
  "No suspicious behavior that can be seen as potential scams.",
  "Don't engage in advertising, trading, selling, buying, or offering services.",
  "No discussion of streamers, Twitch, or any other similar platforms.",
  "Don't use URL shortening services. Always submit the full link.",
  "Don't share codes, scripts, or any other bot service.",
  "Only use the language specified in the chat channel.",
  "No politics or religion talk in chat. This is strictly forbidden.",
];

const ChatBox = ({ isChatBox, setIsChatBox }) => {
  const { pathname } = useLocation();
  const dispatch = useAppDispatch();
  const { isTabletScreen, isChatBoxCollapsed } = useAppSelector((state) => state.ui);

  const editorRef = useRef(null);
  const lastValidMessageRef = useRef("");
  const [messageHtml, setMessageHtml] = useState(""); // Track the rich-text message
  const [messages, setMessages] = useState([]); // Store chat messages
  const MAX_CHARACTERS = 200;
  const [activeButton, setActiveButton] = useState("chat"); // Track the active button
  const [isEmojiPickerVisible, setIsEmojiPickerVisible] = useState(false);
  const [isRulesModalOpen, setIsRulesModalOpen] = useState(false);

  const emojiPickerRef = useRef(null);
  const emojiButtonRef = useRef(null);
  const countryOptions = useMemo(() => countryList().getData(), []);
  const [selectedCountry, setSelectedCountry] = useState(() => {
    const defaultCountry =
      countryOptions.find((option) => option.value === "ID") ??
      countryOptions[0];
    return defaultCountry;
  });
  const menuPortalTarget =
    typeof document !== "undefined" ? document.body : undefined;
  const selectStyles = useMemo(
    () => ({
      control: (provided, state) => ({
        ...provided,
        backgroundColor: "rgba(15, 17, 26, 0.55)",
        borderColor: state.isFocused ? "#9EF837" : "rgba(255,255,255,0.15)",
        minHeight: "36px",
        boxShadow: "none",
        ":hover": {
          borderColor: "#9EF837",
        },
      }),
      menu: (provided) => ({
        ...provided,
        backgroundColor: "#1f1f1f",
        zIndex: 15,
      }),
      singleValue: (provided) => ({
        ...provided,
        color: "#FFFFFF",
        fontWeight: 600,
        fontSize: "13px",
      }),
      option: (provided, state) => ({
        ...provided,
        backgroundColor: state.isFocused
          ? "rgba(158, 248, 55, 0.12)"
          : "transparent",
        color: "#FFFFFF",
        cursor: "pointer",
      }),
      valueContainer: (provided) => ({
        ...provided,
        padding: "0 8px",
      }),
      indicatorsContainer: (provided) => ({
        ...provided,
        svg: { fill: "#9EF837" },
      }),
      dropdownIndicator: (provided, state) => ({
        ...provided,
        color: state.isFocused ? "#9EF837" : "#9EF837",
        padding: "0 6px",
      }),
      clearIndicator: (provided) => ({
        ...provided,
        color: "#9EF837",
        padding: "0 6px",
      }),
      menuPortal: (base) => ({ ...base, zIndex: 20 }),
    }),
    []
  );

  const sanitizeMessageHtml = (html) =>
    DOMPurify.sanitize(html, {
      ALLOWED_TAGS: ["b", "i", "em", "strong", "span", "div", "br", "img"],
      ALLOWED_ATTR: ["style", "class", "data-emoji-id", "alt", "src"],
    });

  const getSelectionSafe = () =>
    typeof window === "undefined" || typeof window.getSelection !== "function"
      ? null
      : window.getSelection();

  const getPlainTextFromHtml = (html) => {
    if (typeof window === "undefined") {
      return html.replace(/<[^>]*>/g, "");
    }
    const container = document.createElement("div");
    container.innerHTML = html;
    return container.textContent ?? "";
  };

  const getClipboardFallbackText = () => {
    if (typeof window === "undefined") {
      return "";
    }

    return window.clipboardData?.getData("text") ?? "";
  };

  const placeCaretAtEnd = (element) => {
    if (!element) {
      return;
    }
    if (typeof document === "undefined") {
      return;
    }
    const selection = getSelectionSafe();
    const range = document.createRange();
    range.selectNodeContents(element);
    range.collapse(false);
    selection?.removeAllRanges();
    selection?.addRange(range);
  };

  const ensureSelectionWithinEditor = () => {
    const editor = editorRef.current;
    const selection = getSelectionSafe();
    if (!editor || !selection) {
      return;
    }

    if (!selection.anchorNode || !editor.contains(selection.anchorNode)) {
      placeCaretAtEnd(editor);
    }
  };

  const insertNodeAtCursor = (node) => {
    const selection = getSelectionSafe();
    const editor = editorRef.current;
    if (!selection || selection.rangeCount === 0 || !editor) {
      editor?.appendChild(node);
      placeCaretAtEnd(editor);
      return;
    }

    const range = selection.getRangeAt(0);
    range.deleteContents();
    range.insertNode(node);
    range.setStartAfter(node);
    range.setEndAfter(node);
    selection.removeAllRanges();
    selection.addRange(range);
  };

  const syncEditorContent = () => {
    const editor = editorRef.current;
    if (!editor) {
      return;
    }
    const sanitized = sanitizeMessageHtml(editor.innerHTML);
    const plainTextLength = getPlainTextFromHtml(sanitized).length;
    if (plainTextLength > MAX_CHARACTERS) {
      editor.innerHTML = lastValidMessageRef.current;
      placeCaretAtEnd(editor);
      return;
    }
    if (sanitized !== editor.innerHTML) {
      editor.innerHTML = sanitized;
      placeCaretAtEnd(editor);
    }
    lastValidMessageRef.current = sanitized;
    setMessageHtml(sanitized);
  };

  const resetEditor = () => {
    if (editorRef.current) {
      editorRef.current.innerHTML = "";
    }
    lastValidMessageRef.current = "";
    setMessageHtml("");
  };

  const handleButtonClick = (button) => {
    setActiveButton(button);
    // Add any additional logic based on the clicked button if needed
  };

  const currentPlainTextLength = useMemo(
    () => getPlainTextFromHtml(messageHtml).length,
    [messageHtml]
  );
  const remainingCharacters = Math.max(0, MAX_CHARACTERS - currentPlainTextLength);

  const handleSend = () => {
    const sanitizedMessage = sanitizeMessageHtml(messageHtml);
    const plainText = getPlainTextFromHtml(sanitizedMessage).trim();
    const hasCustomEmoji = sanitizedMessage.includes("<img");

    if (!plainText && !hasCustomEmoji) {
      return;
    }

    setMessages((prev) => [...prev, sanitizedMessage]);
    resetEditor();
  };

  const handleCollapse = () => {
    dispatch(setChatBoxCollapsed(!isChatBoxCollapsed));
  };

  const handleCountryChange = (option) => {
    if (option) {
      setSelectedCountry(option);
    }
  };

  const formatCountryOption = ({ label, value }) => (
    <div className="country-option">
      <img
        src={`https://flagcdn.com/w20/${value.toLowerCase()}.png`}
        alt={`${label} flag`}
      />
      <span>{label}</span>
    </div>
  );

  const handleEditorInput = () => {
    syncEditorContent();
  };

  const handleEditorKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  const handleEditorPaste = (event) => {
    event.preventDefault();
    const pastedText =
      event.clipboardData?.getData("text/plain") ??
      getClipboardFallbackText();
    ensureSelectionWithinEditor();
    insertNodeAtCursor(document.createTextNode(pastedText));
    syncEditorContent();
  };

  const toggleEmojiPicker = () => {
    setIsEmojiPickerVisible((prev) => {
      const next = !prev;
      if (next) {
        setIsRulesModalOpen(false);
      }
      return next;
    });
  };

  const toggleRulesModal = () => {
    setIsRulesModalOpen((prev) => {
      const next = !prev;
      if (next) {
        setIsEmojiPickerVisible(false);
      }
      return next;
    });
  };

  const handleEmojiSelect = (emojiData) => {
    const editor = editorRef.current;
    if (!editor) {
      return;
    }

    editor.focus();
    ensureSelectionWithinEditor();

    if (emojiData?.isCustom && emojiData?.imageUrl) {
      const emojiImage = document.createElement("img");
      emojiImage.src = emojiData.imageUrl;
      emojiImage.alt = emojiData.names?.[0] ?? "emoji";
      emojiImage.setAttribute("data-emoji-id", emojiData.id ?? "custom-emoji");
      emojiImage.classList.add("custom-emoji");
      insertNodeAtCursor(emojiImage);
    } else {
      const emojiValue = emojiData?.emoji ?? emojiData?.native ?? "";
      if (!emojiValue) {
        return;
      }
      insertNodeAtCursor(document.createTextNode(emojiValue));
    }

    syncEditorContent();
  };

  useEffect(() => {
    if (!isEmojiPickerVisible) return;

    const handleOutsideClick = (event) => {
      if (
        emojiPickerRef.current &&
        !emojiPickerRef.current.contains(event.target) &&
        !emojiButtonRef.current?.contains(event.target)
      ) {
        setIsEmojiPickerVisible(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [isEmojiPickerVisible]);

  return (
    <>
      {isChatBox ? (
        <StyledChatBoxContainer
        className="chatboxmain"
          isTabletScreen={isTabletScreen}
          style={{
            // padding: pathname.includes("/sports")
            //   ? "0px 16px 64px"
            //   : "0px 16px 16px",
            width: isChatBoxCollapsed ? "248px" : "253px",
          }}
        >
          <div className="top-actions-container border-b border-green/30">
            <div className="chat-trades !hidden">
              <div
                className={`btn-chatbox ${
                  activeButton === "chat" ? "active-btn" : ""
                }`}
                onClick={() => handleButtonClick("chat")}
              >
                <MSG />
                Chat
              </div>
              {/* <div
                className={`btn-chatbox ${
                  activeButton === "trades" ? "active-btn" : ""
                }`}
                style={{ cursor: "pointer" }}
                onClick={() => handleButtonClick("trades")}
              >
                <CANDLE_ICON className="switch-icon" />
                Trades
                <ARROW_DOWN className="arrow-icon" />
              </div> */}
            </div>

            <div className="language-select">
              <Select
                classNamePrefix="country-select"
                value={selectedCountry}
                options={countryOptions}
                onChange={handleCountryChange}
                styles={selectStyles}
                formatOptionLabel={formatCountryOption}
                isSearchable
                menuPortalTarget={menuPortalTarget}
                placeholder="Select country"
                // menuIsOpen={true}
              />
            </div>

            <SwitchContainer>
              <div className="container-buttons">
                {/* <COLLAPSE
                  className={`collapse-icon ${
                    isChatBoxCollapsed ? "collapsed" : ""
                  }`}
                  onClick={handleCollapse}
                /> */}
                <button>
                  <img src={IMAGES.CloseIcon} alt="close" onClick={() => setIsChatBox(false)} />
                </button>
                {/* <CROSS
                  className="cross-icon"
                  onClick={() => setIsChatBox(false)}
                /> */}
              </div>
            </SwitchContainer>
          </div>

          {activeButton === "chat" ? (
            <>
              {messages.length === 0 ? (
                <ImagePart>
                  <p>No Messages Yet</p>
                </ImagePart>
              ) : (
                <div className="chat-messages">
                  {messages.map((msg, index) => (
                    <CardMessage
                      key={index}
                      rankIcon={RANK_ICON}
                      playerName={"Alfred"}
                      messageText={msg}
                    />
                  ))}
                </div>
              )}

              <div className="chatbox-footer">
                <div className="flex justify-between items-center gap-2 relative">
                  <div className="emoji-bx">
                    <button
                      type="button"
                      aria-label="Choose emoji"
                      className="emoji-button"
                      onClick={toggleEmojiPicker}
                      ref={emojiButtonRef}
                    >
                      <img src={IMAGES.EmojiIcon} alt="emoji" className="emoji" />
                    </button>
                    {isEmojiPickerVisible && (
                      <div className="emoji-popover" ref={emojiPickerRef}>
                        <EmojiPicker
                          lazyLoadEmojis
                          theme="dark"
                          width={280}
                          height={360}
                          emojiVersion="5.0"
                          onEmojiClick={handleEmojiSelect}
                          autoFocusSearch={false}
                          customEmojis={[
                            {
                              names: ['Alice', 'alice in wonderland'],
                              imgUrl:
                                'https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExMnRodm5oeWhwczAyenc0MmgycmJxM2gzem43bDVuMG95bm9zejlpaSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/144Q1gg0FkTEVG/giphy.gif',
                              id: 'alice'
                            },
                            {
                              names: ['Dog'],
                              imgUrl:
                                'https://cdn.jsdelivr.net/gh/ealush/emoji-picker-react@custom_emojis_assets/dog.png',
                              id: 'dog'
                            },
                            {
                              names: ['Hat'],
                              imgUrl:
                                'https://cdn.jsdelivr.net/gh/ealush/emoji-picker-react@custom_emojis_assets/hat.png',
                              id: 'hat'
                            },
                            {
                              names: ['Vest'],
                              imgUrl:
                                'https://cdn.jsdelivr.net/gh/ealush/emoji-picker-react@custom_emojis_assets/vest.png',
                              id: 'vest'
                            }
                          ]}
                        />
                      </div>
                    )}
                  </div>
                  <div className="chat-input w-full">
                    <MessageInput
                      ref={editorRef}
                      contentEditable
                      role="textbox"
                      aria-multiline="true"
                      aria-label="Chat message input"
                      data-placeholder="Type a message..."
                      suppressContentEditableWarning
                      spellCheck={false}
                      onInput={handleEditorInput}
                      onKeyDown={handleEditorKeyDown}
                      onPaste={handleEditorPaste}
                    />
                  </div>
                  {/* <div className="info">
                    <button
                        onClick={handleSend}
                        className="send-button"
                        disabled={!message}
                      >
                        Send
                        <img src={IMAGES.SendWhite} alt="send" />
                    </button>
                  </div>  */}
                </div>
                <div className="chat-bottom-icons mt-4">
                    <StyledIconSection className="icons-section flex items-center justify-center gap-2">
                      <div className="icons">
                        {/* <SETTINGS className="settings" /> */}
                        <div className="rules-button-wrapper flex items-center justify-center" style={{ position: "relative" }}>
                          <button
                            type="button"
                            className="rules-button"
                            onClick={toggleRulesModal}
                            aria-label="View chat rules"
                          >
                            <img src={IMAGES.exclamationIcon} alt="rules" className="Rules" />
                          </button>
                          {isRulesModalOpen && (
                            <StyledRulesModalOverlay className="rules_overlay" onClick={(event) => event.stopPropagation()}>
                              <div className="rules-modal">
                                <header className="modal-header">
                                  <div className="title-group">
                                    <span role="img" aria-hidden="true">
                                      📜
                                    </span>
                                    <h2>Chat Rules</h2>
                                  </div>
                                  <button
                                    type="button"
                                    className="close-button"
                                    onClick={() => setIsRulesModalOpen(false)}
                                    aria-label="Close"
                                  >
                                    <img src={IMAGES.CloseIcon} alt="close" />
                                  </button>
                                </header>
                                <ol className="rules-list">
                                  {CHAT_RULES.map((rule, index) => (
                                    <li key={rule}>
                                      <span className="rule-index">{index + 1}.</span>
                                      <span className="rule-text">{rule}</span>
                                    </li>
                                  ))}
                                </ol>
                              </div>
                            </StyledRulesModalOverlay>
                          )}
                        </div>
                        {/* <p className="font-inter font-[10px] text-[#97B588]">Rules</p> */}
                        <img src={IMAGES.Settings} alt="emoji" className="settings" />
                      </div>
                      <div className="flex justify-end items-center mt-0">
                        <p className="info-value mr-0 text-right">{remainingCharacters}</p>
                      </div> 
                    </StyledIconSection>
                </div>
              </div>
            </>
          ) : (
            <div className="container-bets">
              <div class="section-title" style={{ marginBottom: "21px" }}>
                My Active Bets
              </div>
              <div class="active-bets" style={{ padding: "0px 0px 10px" }}>
                <CANDLE_ICON />

                <div class="text">No Bets Yet</div>
              </div>

              <div style={{ paddingTop: "25px" }}>
                <div class="section-title" style={{ marginBottom: "10px" }}>
                  Market Prices
                </div>
                <CryptoFuturesCoins />
              </div>
            </div>
          )}
        </StyledChatBoxContainer>
      ) : null}
    </>
  );
};

export default ChatBox;
