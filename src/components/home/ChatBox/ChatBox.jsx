//assets
import { useEffect, useMemo, useRef, useState } from "react";
import { ReactComponent as MSG } from "../../../assets/images/Frame (31).svg?react";
import { ReactComponent as CANDLE_ICON } from "../../../assets/images/Frame (32).svg?react";
import EmojiPicker from "emoji-picker-react";
import Select from "react-select";
import CryptoFuturesCoins from "../../Common/CryptoFuturesCoins/CryptoFuturesCoins";
import CardMessage from "./CardMessage";
import {
  ImagePart,
  StyledChatBoxContainer,
  StyledIconSection,
  SwitchContainer,
  StyledRulesModalOverlay,
} from "./styles";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import IMAGES from "../../../assets/images";
import useSocket from "../../../context/SocketContext";
import {
  useGetChatMessagesQuery,
  useLazyGetUsersQuery,
} from "../../../store/api/chatApi";
import { toast } from "react-toastify";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import InfiniteScroll from "react-infinite-scroll-component";
import { Mention, MentionsInput } from "react-mentions";
import { format } from "date-fns";
import { useClickOutside } from "../../../hooks/useClickOutside";
import { SOCKET_EVENTS, TOAST_CONFIG } from "../../../constants/constants";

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

export const CUSTOM_EMOJIS = [
  {
    names: ["Alice", "alice in wonderland"],
    imgUrl:
      "https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExMnRodm5oeWhwczAyenc0MmgycmJxM2gzem43bDVuMG95bm9zejlpaSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/144Q1gg0FkTEVG/giphy.gif",
    id: "alice",
  },
  {
    names: ["Dog"],
    imgUrl:
      "https://cdn.jsdelivr.net/gh/ealush/emoji-picker-react@custom_emojis_assets/dog.webp",
    id: "dog",
  },
  {
    names: ["Hat"],
    imgUrl:
      "https://cdn.jsdelivr.net/gh/ealush/emoji-picker-react@custom_emojis_assets/hat.webp",
    id: "hat",
  },
  {
    names: ["Vest"],
    imgUrl:
      "https://cdn.jsdelivr.net/gh/ealush/emoji-picker-react@custom_emojis_assets/vest.webp",
    id: "vest",
  },

  // -------------------------------
  // 🔥 Added Custom Emojis (10 new)
  // -------------------------------
  {
    names: ["Cat", "Kitty"],
    imgUrl: "https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif",
    id: "cat",
  },
  {
    names: ["Laugh", "LOL"],
    imgUrl: "https://media.giphy.com/media/5GoVLqeAOo6PK/giphy.gif",
    id: "laugh",
  },
  {
    names: ["Thumbs Up", "Like"],
    imgUrl: "https://media.giphy.com/media/l4pTfx2qLszoacZRS/giphy.gif",
    id: "thumbsup",
  },
  {
    names: ["Fire"],
    imgUrl: "https://media.giphy.com/media/l3q2K5jinAlChoCLS/giphy.gif",
    id: "fire",
  },
  {
    names: ["Heart", "Love"],
    imgUrl: "https://media.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif",
    id: "heart",
  },
  {
    names: ["Cool", "Sunglasses"],
    imgUrl: "https://media.giphy.com/media/12XMGIWtrHBl5e/giphy.gif",
    id: "cool",
  },
  {
    names: ["Party", "Celebration"],
    imgUrl: "https://media.giphy.com/media/3oriO0OEd9QIDdllqo/giphy.gif",
    id: "party",
  },
  {
    names: ["Angry", "Mad"],
    imgUrl: "https://media.giphy.com/media/3o6Zt481isNVuQI1l6/giphy.gif",
    id: "angry",
  },
  {
    names: ["Cry", "Sad"],
    imgUrl: "https://media.giphy.com/media/ROF8OQvDmxytW/giphy.gif",
    id: "cry",
  },
  {
    names: ["Thinking", "Hmm"],
    imgUrl: "https://media.giphy.com/media/3og0IPMeRE8ZQWzP8k/giphy.gif",
    id: "thinking",
  },
];

const DEFAULT_COUNTRY = "India";
const ChatBox = ({ isChatBox, setIsChatBox, chatRooms = [] }) => {
  const dispatch = useAppDispatch();
  const { isTabletScreen, isChatBoxCollapsed } = useAppSelector(
    (state) => state.ui
  );
  const [portalHost, setPortalHost] = useState(null);
  useEffect(() => {
    setPortalHost(document.getElementById("suggestions-root"));
  }, []);

  const scrollableDivRef = useRef(null);
  const { socket } = useSocket();
  const editorRef = useRef(null);
  const [message, setMessage] = useState(""); // Track the input message
  const [messages, setMessages] = useState([]); // Store chat messages
  const [isSending, setIsSending] = useState(false); // Prevent duplicate sends
  const MAX_CHARACTERS = 200;
  const [activeButton, setActiveButton] = useState("chat"); // Track the active button
  const [isEmojiPickerVisible, setIsEmojiPickerVisible] = useState(false);
  const [isRulesModalOpen, setIsRulesModalOpen] = useState(false);
  const [editingMessageId, setEditingMessageId] = useState(null); // Track which message is being edited
  const emojiPickerRef = useRef(null);
  const emojiButtonRef = useRef(null);
  const rulesModalRef = useRef(null);
  const rulesButtonRef = useRef(null);
  const countryOptions = useMemo(
    () =>
      chatRooms?.map((item) => ({
        ...item,
        label: item.name,
        value: item._id,
      })),
    [chatRooms]
  );
  const [selectedCountry, setSelectedCountry] = useState(() => {
    const defaultCountry =
      countryOptions.find((option) => option.label === DEFAULT_COUNTRY) ??
      countryOptions[0];
    return defaultCountry;
  });
  const [limit, setLimit] = useState(20);
  const {
    data: chatMessages,
    refetch,
    isFetching,
    fulfilledTimeStamp,
  } = useGetChatMessagesQuery(
    {
      chatroomId: selectedCountry?._id,
      limit,
    },
    {
      refetchOnMountOrArgChange: true,
      skip: !selectedCountry?._id && !isChatBox,
    }
  );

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
      input: (provided) => ({
        ...provided,
        color: "#FFFFFF",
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

  const getSelectionSafe = () =>
    typeof window === "undefined" || typeof window.getSelection !== "function"
      ? null
      : window.getSelection();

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

  const handleButtonClick = (button) => {
    setActiveButton(button);
    // Add any additional logic based on the clicked button if needed
  };

  const remainingCharacters = Math.max(0, MAX_CHARACTERS - message?.length);

  const handleSend = () => {
    if (message.trim() === "" || isSending) return;

    const messageToSend = message.trim();
    setMessage(""); // Clear input immediately
    setIsSending(true); // Block further sends

    socket?.emit(
      SOCKET_EVENTS.CHAT_SEND_MESSAGE,
      {
        chatroomId: selectedCountry?._id,
        message: messageToSend,
      },
      (res) => {
        setIsSending(false); // Re-enable sending
        if (res?.status) {
          scrollableDivRef.current?.scrollTo({
            top: scrollableDivRef.current.scrollHeight,
            behavior: "smooth",
          });
        } else {
          toast.error(res?.message || "Failed to send message.");
        }
      }
    );
  };

  const handleCountryChange = (option) => {
    if (option) {
      socket?.emit(SOCKET_EVENTS.LEAVE_ROOM, { room: selectedCountry?._id });
      socket?.emit(SOCKET_EVENTS.JOIN_ROOM, { room: option?._id });
      setSelectedCountry(option);
      setMessages([]);
    }
  };

  // Edit message handlers
  const handleStartEdit = (messageId) => {
    setEditingMessageId(messageId);
  };

  const handleCancelEdit = () => {
    setEditingMessageId(null);
  };

  const handleEditMessage = (messageId, newMessage) => {
    if (!socket) {
      toast.error(TOAST_CONFIG.TOAST_MESSAGES.SOMETHING_WENT_WRONG);
      return;
    }

    socket.emit(
      SOCKET_EVENTS.CHAT_EDIT_MESSAGE,
      {
        chatMessageId: messageId,
        message: newMessage,
      },
      (res) => {
        if (res?.status) {
          // Update the message in local state
          setMessages((prevMessages) =>
            prevMessages.map((msg) =>
              (msg._id === messageId || msg.chatMessageId === messageId)
                ? { ...msg, message: newMessage, isEdited: true }
                : msg
            )
          );
          toast.success(TOAST_CONFIG.TOAST_MESSAGES.MESSAGE_UPDATED_SUCCESSFULLY);
        } else {
          toast.error(res?.message || "Failed to edit message");
        }
        setEditingMessageId(null);
      }
    );
  };

  const handleDeleteMessage = (messageId) => {
    if (!socket) {
      toast.error(TOAST_CONFIG.TOAST_MESSAGES.SOMETHING_WENT_WRONG);
      return;
    }

    socket.emit(
      SOCKET_EVENTS.CHAT_DELETE_MESSAGE,
      {
        chatMessageId: messageId,
      },
      (res) => {
        if (res?.status) {
          console.log("message deleted successfully message id", messageId, "previoud msgs", messages);
          // Remove the message from local state
          setMessages((prevMessages) =>
            prevMessages.filter((msg) => {
              let msgId = msg._id;
              if (!msgId) {
                msgId = msg.chatMessageId;
              }
              return msgId !== messageId
            })
          );
          toast.success("Message deleted successfully");
        } else {
          toast.error(res?.message || "Failed to delete message");
        }
      }
    );
  };

  const formatCountryOption = ({ label, value, logoURL }) => (
    <div className="country-option" key={value}>
      <img
        loading="lazy"
        src={logoURL?.replace("48x36", "w20")}
        alt={`${label} flag`}
      />
      <span>{label}</span>
    </div>
  );

  const handleEditorKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  const handleEditorPaste = (event) => {
    event.preventDefault();
    const pastedText =
      event.clipboardData?.getData("text/plain") ?? getClipboardFallbackText();
    ensureSelectionWithinEditor();
    // Limit pasted text to not exceed MAX_CHARACTERS
    setMessage((prev) => {
      const newMessage = prev + pastedText;
      return newMessage.slice(0, MAX_CHARACTERS);
    });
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
    if (emojiData?.isCustom && emojiData?.imageUrl) {
      setMessage((prev) => {
        const newMessage = prev + ` :${emojiData?.emoji}:`;
        return newMessage.slice(0, MAX_CHARACTERS);
      });
    } else {
      const emojiValue = emojiData?.emoji ?? emojiData?.native ?? "";
      if (!emojiValue) {
        return;
      }
      setMessage((prev) => {
        const newMessage = prev + emojiValue;
        return newMessage.slice(0, MAX_CHARACTERS);
      });
    }
  };
  const [trigger] = useLazyGetUsersQuery();
  const SuggestionMenu = (item, _, __, ___, focused) => (
    <div
      className="suggestion-menu"
      key={item.id}
      style={{
        backgroundColor: focused ? "#7AC753" : "#1F1F1F",
        color: focused ? "#000000" : "#FFFFFF",
        width: "253px",
        padding: "8px 10px",
        wordBreak: "break-all",
      }}
    >
      {item.display}
    </div>
  );
  const fetchSuggestions = (searchString, callback) => {
    // if (!searchString) return;
    const payload = { skip: 0, limit: 5 };
    if (searchString) {
      payload.searchString = searchString;
    }
    trigger(payload).then((res) => {
      callback(
        res?.data?.data?.data?.map((item) => ({
          display: item.name || item.wallet,
          id: item._id,
        })) || []
      );
      console.log(res?.data?.data?.data, "suggestions");
    });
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

  // Use the custom hook for chat rules modal
  useClickOutside(
    rulesModalRef,
    () => {
      if (isRulesModalOpen) {
        setIsRulesModalOpen(false);
      }
    },
    [rulesButtonRef] // Exception: don't close when clicking the rules button
  );

  useEffect(() => {
    if (countryOptions?.length) {
      const defaultCountry =
        countryOptions.find((option) => option.label === DEFAULT_COUNTRY) ??
        countryOptions[0];
      setSelectedCountry(defaultCountry);
      socket?.emit(SOCKET_EVENTS.JOIN_ROOM, { room: defaultCountry?._id }); //join default room

      return () => {
        socket?.emit(SOCKET_EVENTS.LEAVE_ROOM, { room: defaultCountry?._id }); //leave room on unmount
      };
    }
  }, [countryOptions, socket]);

  useEffect(() => {
    if (chatMessages?.data?.data?.length) {
      setMessages(chatMessages.data.data || []);
    }
  }, [chatMessages]);

  useEffect(() => {
    if (!socket) return;
    socket.on(SOCKET_EVENTS.CHAT_MESSAGE_SENT, (data) => {
      setMessages((prev) => [data, ...prev]);
    });
    return () => {
      socket.off(SOCKET_EVENTS.CHAT_MESSAGE_SENT);
    };
  }, [socket]);

  useEffect(() => {
    if (isChatBox && selectedCountry?._id && typeof refetch === "function") {
      refetch();
    }
  }, [isChatBox, refetch, selectedCountry?._id]);

  return (
    <>
      <div id="suggestions-root" style={{ position: "relative", zIndex: 9999 }} />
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
                className={`btn-chatbox ${activeButton === "chat" ? "active-btn" : ""}`}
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
                getOptionValue={(data) => data?._id}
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
                  <img
                    loading="lazy"
                    src={IMAGES.CloseIcon}
                    alt="close"
                    width={16}
                    height={16}
                    onClick={() => setIsChatBox(false)}
                  />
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
              {isFetching ? (
                <div style={{ height: "100%", width: "100%" }} className="p-2">
                  {Array.from({ length: 10 }).map((_, index) => (
                    <div
                      key={index}
                      className="flex-1"
                      style={{
                        backgroundColor: "#222324",
                        padding: "8px",
                        borderRadius: "8px",
                        marginBottom: "8px",
                      }}
                    >
                      {Array.from({
                        length: Math.floor(Math.random() * 3) + 1,
                      }).map(() => (
                        <Skeleton
                          height={30}
                          width={"100%"}
                          baseColor="#222324"
                          highlightColor="#355421"
                          className="mb-1"
                          duration={0.8}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              ) : messages.length === 0 ? (
                <div style={{ height: "100%", width: "100%" }}>
                  <ImagePart>
                    <p>No Messages Yet</p>
                  </ImagePart>
                </div>
              ) : (
                <div
                  className="chat-content"
                  id="chatScrollableDiv"
                  ref={scrollableDivRef}
                >
                  <InfiniteScroll
                    dataLength={messages?.length || 0}
                    scrollThreshold={0.05}
                    scrollableTarget="chatScrollableDiv"
                    inverse
                    style={{
                      display: "flex",
                      flexDirection: "column-reverse",
                    }}
                  >
                    {messages?.map((msg) => (
                      <CardMessage
                        key={msg?._id}
                        message={msg}
                        isEditing={editingMessageId === msg?._id || editingMessageId === msg?.chatMessageId}
                        onStartEdit={handleStartEdit}
                        onCancelEdit={handleCancelEdit}
                        onEditMessage={handleEditMessage}
                        onDeleteMessage={handleDeleteMessage}
                      />
                    ))}
                  </InfiniteScroll>
                  <div className="flex justify-between px-2 mb-2">
                    <span>{format(new Date(fulfilledTimeStamp), "MMMM")}</span>
                    <span>{format(new Date(fulfilledTimeStamp), "h:m a")}</span>
                  </div>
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
                      <img
                        loading="lazy"
                        src={IMAGES.EmojiIcon}
                        width={26}
                        height={26}
                        alt="emoji"
                        className="emoji"
                      />
                    </button>
                    {isEmojiPickerVisible && (
                      <div className="emoji-popover" ref={emojiPickerRef}>
                        <EmojiPicker
                          lazyLoadEmojis
                          theme="dark"
                          width={348}
                          height={360}
                          emojiVersion="5.0"
                          onEmojiClick={handleEmojiSelect}
                          autoFocusSearch={false}
                          customEmojis={CUSTOM_EMOJIS}
                        />
                      </div>
                    )}
                  </div>
                  <div className="chat-input w-full">
                    <MentionsInput
                      singleLine={false}
                      forceSuggestionsAboveCursor
                      aria-multiline="true"
                      aria-label="Chat message input"
                      placeholder="Type a message..."
                      allowSpaceInQuery
                      onKeyDown={handleEditorKeyDown}
                      onPaste={handleEditorPaste}
                      className="chat-msg-input"
                      onChange={(e) => {
                        const newValue = e.target.value;
                        // Enforce MAX_CHARACTERS limit
                        if (newValue.length <= MAX_CHARACTERS) {
                          setMessage(newValue);
                        } else {
                          setMessage(newValue.slice(0, MAX_CHARACTERS));
                        }
                      }}
                      value={message}
                      suggestionsPortalHost={portalHost}
                    >
                      <Mention
                        trigger="@"
                        data={fetchSuggestions}
                        appendSpaceOnAdd
                        displayTransform={(_, display) => `@${display}`}
                        renderSuggestion={SuggestionMenu}
                      />
                    </MentionsInput>
                  </div>
                  {/* <div className="info">
                    <button
                        onClick={handleSend}
                        className="send-button"
                        disabled={!message}
                      >
                        Send
                        <img loading="lazy" src={IMAGES.SendWhite} alt="send" />
                    </button>
                  </div>  */}
                </div>
                <div className="chat-bottom-icons mt-4">
                  <StyledIconSection className="icons-section flex items-center justify-center gap-2">
                    <div className="icons">
                      {/* <SETTINGS className="settings" /> */}
                      <div
                        className="rules-button-wrapper flex items-center justify-center"
                        style={{ position: "relative" }}
                      >
                        <button
                          type="button"
                          className="rules-button"
                          id="rules-button-id"
                          onClick={toggleRulesModal}
                          aria-label="View chat rules"
                          ref={rulesButtonRef}
                        >
                          <img
                            loading="lazy"
                            src={IMAGES.exclamationIcon}
                            alt="rules"
                            className="Rules"
                          />
                        </button>
                        {isRulesModalOpen && (
                          <StyledRulesModalOverlay
                            className="rules_overlay"
                            onClick={(event) => event.stopPropagation()}
                            ref={rulesModalRef}
                          >
                            <div className="rules-modal">
                              <div className="rules-modal-in">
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
                                    <img
                                      loading="lazy"
                                      src={IMAGES.CloseIcon}
                                      width={16}
                                      height={16}
                                      alt="close"
                                    />
                                  </button>
                                </header>
                                <div className="rules-modal-content">
                                  <ol className="rules-list">
                                    {CHAT_RULES.map((rule, index) => (
                                      <li key={rule}>
                                        <span className="rule-index">{index + 1}.</span>
                                        <span className="rule-text">{rule}</span>
                                      </li>
                                    ))}
                                  </ol>
                                </div>
                              </div>
                            </div>
                          </StyledRulesModalOverlay>
                        )}
                      </div>
                      {/* <p className="font-inter font-[10px] text-[#97B588]">Rules</p> */}
                      <img
                        loading="lazy"
                        src={IMAGES.Settings}
                        width={16}
                        height={16}
                        alt="settings"
                        className="settings"
                      />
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
