import React, { useState, useRef, useEffect } from "react";
import { StyledCardMessage } from "./styles";
import IMAGES from "../../../assets/images";
import { CUSTOM_EMOJIS } from "./ChatBox";
import { truncateAddress } from "../../../utils/formatters";
import { MoreVertical, Pencil, Check, X, Trash2 } from "lucide-react";
import { useGetProfileQuery } from "../../../store/api/userApi";
import { useClickOutside } from "../../../hooks/useClickOutside";

const CardMessage = ({
  message,
  onEditMessage,
  isEditing,
  onStartEdit,
  onCancelEdit,
  onDeleteMessage,
}) => {
  const [editText, setEditText] = useState(message?.message || "");
  const [showMenu, setShowMenu] = useState(false);
  const inputRef = useRef(null);
  const menuRef = useRef(null);
  const menuButtonRef = useRef(null);
  const { data: profileData } = useGetProfileQuery();
  const currentUser = profileData?.data;
  const MAX_CHARACTERS = 200;


  // Check if current user is the sender of this message
  const isOwnMessage = currentUser?._id === message?.senderUser?._id;

  // Close menu when clicking outside
  useClickOutside(menuRef, () => setShowMenu(false), [menuButtonRef]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      // Move cursor to end
      inputRef.current.setSelectionRange(editText.length, editText.length);
    }
  }, [isEditing]);

  useEffect(() => {
    // Reset edit text when message changes
    setEditText(message?.message || "");
  }, [message?.message]);

  const handleEditSubmit = () => {
    if (editText.trim() && editText.trim() !== message?.message) {
      let msgId = message._id;
      if (!msgId) {
        msgId = message?.chatMessageId;
      }

      onEditMessage(msgId, editText.trim());
    } else {
      onCancelEdit();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleEditSubmit();
    } else if (e.key === "Escape") {
      onCancelEdit();
      setEditText(message?.message || "");
    }
  };

  const handleEditClick = () => {
    setShowMenu(false);
    onStartEdit(message._id || message?.chatMessageId);
  };

  const handleDeleteClick = () => {
    setShowMenu(false);
    onDeleteMessage(message._id || message?.chatMessageId);
  };

  const renderMessageContent = () => {
    if (isEditing) {
      return (
        <div className="edit-message-container">
          <input
            ref={inputRef}
            type="text"
            value={editText}
            onChange={(e) => {
              const newValue = e.target.value;
              if (newValue.length <= MAX_CHARACTERS) {
                setEditText(newValue);
              }
            }}
            onKeyDown={handleKeyDown}
            className="edit-message-input"
            maxLength={MAX_CHARACTERS}
          />
          <div className="edit-message-actions">
            <button
              className="edit-action-btn confirm"
              onClick={handleEditSubmit}
              title="Save"
            >
              <Check size={14} />
            </button>
            <button
              className="edit-action-btn cancel"
              onClick={() => {
                onCancelEdit();
                setEditText(message?.message || "");
              }}
              title="Cancel"
            >
              <X size={14} />
            </button>
          </div>
        </div>
      );
    }

    return (
      <span
        className="message"
        dangerouslySetInnerHTML={{
          __html:
            message?.message?.replaceAll(/:([a-zA-Z0-9_]+):/g, (match, p1) => {
              const selected = CUSTOM_EMOJIS?.find((emoji) => emoji.id === p1);
              return selected
                ? `<img loading="lazy" src="${selected.imgUrl}" alt="${p1}" />`
                : match;
            }) ?? "",
        }}
      />
    );
  };

  return (
    <StyledCardMessage className="message-item">
      {/* 3-dot menu at top right */}
      {isOwnMessage && !isEditing && (
        <div className="message-menu-wrapper">
          <button
            ref={menuButtonRef}
            className="menu-btn"
            onClick={() => setShowMenu(!showMenu)}
            title="Options"
          >
            <MoreVertical size={14} />
          </button>
          {showMenu && (
            <div ref={menuRef} className="message-menu">
              <button className="menu-item" onClick={handleEditClick}>
                <Pencil size={12} />
                <span>Edit</span>
              </button>
              <button className="menu-item delete" onClick={handleDeleteClick}>
                <Trash2 size={12} />
                <span>Delete</span>
              </button>
            </div>
          )}
        </div>
      )}

      <div className="container-name flex flex-row justify-start items-start gap-3">
        <div className="icon w-[45px] h-[45px] rounded-full overflow-hidden">
          <img loading="lazy" src={IMAGES.User1} alt="" scale="1" />
        </div>
        <div className="message-text flex flex-col justify-center items-start gap-1 flex-1">
          <div className="name">
            {message?.senderUser?.name ||
              truncateAddress(message?.senderUser?.wallet)}
            :
          </div>
          {renderMessageContent()}
        </div>
      </div>
    </StyledCardMessage>
  );
};

export default CardMessage;
