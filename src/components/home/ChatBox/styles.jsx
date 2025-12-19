import styled from "styled-components";

export const StyledChatBoxContainer = styled.div`
//chatbox
  width: 253px;
  // height: ${(props) => props.isTabletScreen ? "calc(100vh - 64px)" : "calc(100vh - 60px)"};
  height: ${(props) => props.isTabletScreen ? "calc(100vh - 0px)" : "calc(100vh - 0px)"};
  // padding: 0px 16px 16px;
  display: flex;
  flex-direction: column;
  position: fixed;
  right: 0;
  // top: 60px;
  top: 0px;
  // background: #1f2330;
  z-index: 8;

  color: #b1b6c6;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: 14.4px;
  text-transform: uppercase;

  .top-actions-container {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 18px;
    padding: 16px 0;
    gap: 10px;
    margin: 0 16px 16px;
  }

  .chat-trades {
    flex: 1 1 0%;
    display: flex;
    -webkit-box-align: center;
    align-items: center;
    gap: 4px;
    white-space: nowrap;
    overflow: auto hidden;
  }

  .language-select {
    min-width: 180px;
    max-width: 220px;
    .country-select__control {
      background: rgba(15, 17, 26, 0.55);
      border-color: rgba(255, 255, 255, 0.15);
    }
  }

  .country-option {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    img {
      width: 20px;
      height: 20px;
      border-radius: var(--r-50);
      object-fit: cover;
      background: #000;
    }
  }

  .btn-chatbox {
    display: flex;
    -webkit-box-align: center;
    align-items: center;
    column-gap: 6px;
    height: 30px;
    min-height: 30px;
    padding: 0px 10px;
    border-radius: var(--r-sm);
    color: rgb(103, 109, 124);
    text-transform: uppercase;
    transition: all 0.1s ease 0s;
    font-size: 12px;
    font-weight: 800;
    font-style: normal;
    cursor: pointer;
    user-select: none;

    &:hover {
      background: rgba(203, 215, 255, 0.03);
    }
  }

  .active-btn {
    background: rgba(203, 215, 255, 0.03);
    color: rgb(255, 255, 193);
    text-shadow: rgb(255, 93, 0) 0px 0px 10px;

    svg {
      filter: drop-shadow(rgb(255, 93, 0) 0px 0px 6px);
    }
  }

  .switch-icon {
    width: 9px;
    height: 14px;
  }

  .arrow-icon {
    width: 7px;
    height: 5px;
  }

  .chat-messages {
    display: flex;
    flex-direction: column;
    flex: 1 1 0%;
    min-height: 0px;
    padding-right: 4px;
    overflow-wrap: break-word;
    color: rgb(177, 182, 198);
    overflow: hidden auto;
    margin:0 16px 0;

    &::-webkit-scrollbar {
      height: 5px;
      width: 5px;
    }
    &::-webkit-scrollbar-corner,
    ::-webkit-scrollbar-track {
      background: 0 0;
    }
    &::-webkit-scrollbar-thumb {
      background-color: rgba(203, 215, 255, 0.1);
      border-radius: var(--r-sm);
    }
  }

  .container-bets {
    flex: 1 1 0%;
    min-height: 0px;
    padding: 15px 8px 0px 0px;
    margin-right: -12px;
    overflow: hidden auto;
  }

  .section-title {
    display: flex;
    -webkit-box-align: center;
    align-items: center;
    text-transform: uppercase;
    color: rgb(255, 255, 255);
    font-size: 14px;
    font-weight: 800;
    font-style: normal;
  }

  .active-bets {
    display: flex;
    flex-direction: column;
    -webkit-box-align: center;
    align-items: center;
    gap: 16px;
    -webkit-box-pack: center;
    justify-content: center;
    padding: 24px 0px 48px;

    color: rgb(103, 109, 124);

    svg {
      fill: currentcolor;
      width: 16px;
      min-width: 16px;
      height: auto;
    }

    .text {
      display: flex;
      -webkit-box-align: center;
      align-items: center;
      text-transform: uppercase;
      font-weight: 800;
      font-style: normal;
      font-size: 14px;
    }
  }
`;

export const ChatContainer = styled.div`
  padding: 7px 10px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(203, 215, 255, 0.03);
  border-radius: var(--r-sm);

  // img {
  //   height: 12px;
  //   width: 11px;
  // }

  p {
    width: 30px;
    color: #ffffc1;
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: 14.4px;
    text-transform: uppercase;
  }
`;

export const SwitchContainer = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;

  .collapse-icon {
    fill: currentcolor;
    width: 22px;
    min-width: 22px;
    height: auto;
    cursor: pointer;
    color: rgb(134, 141, 166);

    &:hover {
      color: rgb(177, 182, 198);
    }
  }

  .collapsed {
    transform: rotate(180deg);
  }

  .cross-icon {
    fill: currentcolor;
    width: 20px;
    min-width: 20px;
    height: auto;
    cursor: pointer;
    color: rgb(134, 141, 166);

    &:hover {
      color: rgb(177, 182, 198);
    }
  }

  .container-buttons {
    display: flex;
    gap: 4px;
  }
`;

export const ImagePart = styled.div`
  display: inline-flex;
  padding: 15px;
  align-items: center;
  justify-content: center;
  gap: 10px;
  border-radius: 8px;
  // background: rgba(60, 29, 68, 0.26);
  background: #2424227d;
  margin: 0 16px;
  width: calc(100% - 32px);

  p {
    color: #97B588;
    font-size: 13px;
    font-style: normal;
    font-weight: 400;
    line-height: 21px;
    text-transform: none;
  }
`;

export const MessageInput = styled.div`
  display: flex;
  align-items: center;
  min-height: 40px;
  width: 100%;
  padding: 6px 45px 6px 15px;
  border-radius: var(--r-sm);
  border: 1px solid #4AAF2780;
  background: rgba(15, 17, 26, 0.55);
  transition: background 0.1s ease 0s;
  position: relative;
  margin: 0 auto;
  color: #fff;
  margin-top: auto;
  outline: none;
  white-space: pre-wrap;
  word-break: break-word;
  overflow-y: auto;
  font-size: 14px;

  &[data-placeholder]:empty::before {
    content: attr(data-placeholder);
    color: rgba(177, 182, 198, 0.6);
    pointer-events: none;
  }

  img.custom-emoji {
    width: 20px;
    height: 20px;
    vertical-align: middle;
    display: inline-block;
    margin: 0 1px;
  }
`;

export const StyledIconSection = styled.div`
  display: flex;
  justify-content: space-between;
  margin: 6px auto 0;
  width: 100%;
  gap:10px;
  position: relative;

  & > div {
    display: inline-flex;
    align-items: center;
    gap: 12px;
  }

  // img {
  //   width: 21px;
  //   height: 20px;
  //   flex-shrink: 0;
  // }

  p {
    width: 37px;
    // color: #ffffff;
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: 14.4px;
    text-transform: uppercase;
  }

  .emoji {
    // width: 21px;
    // height: 20px;
    // flex-shrink: 0;
  }

  .emoji-button {
    border: none;
    background: transparent;
    padding: 0;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
  }


  .emoji-popover {
    position: absolute;
    // right: -8px;
    // left: auto;
    // bottom: 40px;
    // z-index: 20;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
    border-radius: var(--r-md);
    overflow: hidden;
  }

  .settings {
    // width: 13px;
    // height: 13px;
    // flex-shrink: 0;
  }

  .info {
    display: flex;
    gap: 6px;
    align-items: center;

    .info-value {
      width: 24px;
      color: #97B588;
      font-size: 12px;
      font-style: normal;
      font-weight: 600;
      line-height: 14.4px;
      text-transform: uppercase;
    }

    .send-button {
      display: inline-flex;
      padding: 8px 16px;
      align-items: center;
      justify-content: center;
      gap: 10px;
      color: #fff;
      font-weight: 600;
      font-style: normal;
      font-size: 12px;
      border-radius: var(--r-sm);
      cursor: pointer;
      filter: drop-shadow(0px 2px 3px rgba(45, 114, 13, 0.6));

      &:hover {
        background: var(--grad-green);
        box-shadow: 0px 0px 4.86207px rgba(132, 23, 201, 0.25), inset 0px 1.62069px 3.24138px #C9FFB1, inset 0px -1.62069px 0px #48AE25;
      }

      img{
        filter:invert(0) brightness(100%) contrast(100%);
      }
      

      &:not(:disabled) {
        &:hover {
          filter: brightness(110%);
        }
      }

      &:disabled {
        // opacity: 0.8;
        cursor: default;
      }
    }
  }

  .rules-button {
    border: none;
    background: transparent;
    padding: 0;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
  }
`;

export const StyledCardMessage = styled.div`
  font-size: 1rem;
  line-height: 1.2;
  overflow-wrap: break-word;
  color: rgb(177, 182, 198);
  box-sizing: border-box;
  position: relative;
  padding: 8px;
  background: rgba(203, 215, 255, 0.03);
  // border-radius: var(--r-sm);
  margin-bottom: 8px;

  .container-name {
    // cursor: pointer;
    font-size: 13px;
    overflow: hidden;
    // white-space: nowrap;
    text-overflow: ellipsis;
    display: inline-flex;
    vertical-align: middle;
    margin-right: 5px;
    max-width: 100%;

    .icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 42px;
      width: 42px;
      min-height: 42px;
      height: 42px;

      img {
        width: 80%;
        vertical-align: middle;
      }
    }

    .name-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      gap: 8px;
    }

    .name {
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;

      color: white;
      font-weight: 600;
    }
  }

  .message-menu-wrapper {
    position: absolute;
    top: 4px;
    right: 4px;
  }

  .menu-btn {
    opacity: 0;
    background: transparent;
    border: none;
    border-radius: 4px;
    padding: 4px;
    cursor: pointer;
    color: #93949D;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;

    &:hover {
      background: rgba(255, 255, 255, 0.1);
      color: #fff;
    }
  }

  &:hover .menu-btn {
    opacity: 1;
  }

  .message-menu {
    position: absolute;
    top: 100%;
    right: 0;
    margin-top: 4px;
    background: #1f1f1f;
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 6px;
    padding: 4px 0;
    min-width: 100px;
    z-index: 10;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  }

  .menu-item {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    padding: 8px 12px;
    background: transparent;
    border: none;
    color: #b1b6c6;
    font-size: 12px;
    cursor: pointer;
    transition: all 0.15s ease;
    text-align: left;

    &:hover {
      background: rgba(122, 199, 83, 0.15);
      color: #7AC753;
    }

    &.delete {
      color: #ef4444;

      &:hover {
        background: rgba(239, 68, 68, 0.15);
        color: #ef4444;
      }
    }
  }

  .edit-message-container {
    display: flex;
    flex-direction: column;
    gap: 8px;
    width: 100%;
  }

  .edit-message-input {
    width: 100%;
    padding: 8px 10px;
    background: rgba(15, 17, 26, 0.55);
    border: 1px solid #4AAF2780;
    border-radius: 4px;
    color: #fff;
    font-size: 12px;
    outline: none;
    transition: border-color 0.2s ease;

    &:focus {
      border-color: #7AC753;
    }
  }

  .edit-message-actions {
    display: flex;
    gap: 6px;
    justify-content: flex-end;
  }

  .edit-action-btn {
    background: transparent;
    border: 1px solid;
    border-radius: 4px;
    padding: 4px 8px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;

    &.confirm {
      border-color: #7AC753;
      color: #7AC753;

      &:hover {
        background: rgba(122, 199, 83, 0.15);
      }
    }

    &.cancel {
      border-color: #ef4444;
      color: #ef4444;

      &:hover {
        background: rgba(239, 68, 68, 0.15);
      }
    }
  }

  .edited-label {
    font-size: 10px;
    color: #676d7c;
    font-style: italic;
    margin-top: 2px;
  }

  .message {
    vertical-align: middle;
    line-height: 17px;
    font-weight: 600;
    font-style: normal;
    font-size: 12px;
    color: #93949D;
    white-space: normal;
    overflow-wrap: break-word;
    text-transform: none;
    margin-bottom:8px;
    word-break: break-all;
    gap: 2px;
    img {
      width: 16px;
      height: 16px;
      display:inline;
    }
    .user-reference{
      color: #7AC753;
      line-height: 17px;
    }
  }
  .message-item .message-text {
      max-width: 130px;
  }
  .container-name .name {
    max-width: 130px;
  }
`;

export const StyledRulesModalOverlay = styled.div`
  position: absolute;
  right: 34px;
  bottom: -16px;
  backdrop-filter: blur(12.5px);
  padding: 0;
  z-index: 50;

  @media (max-width: 768px) {
    max-width: 330px;
    bottom: 30px;
    left: 0;
    right: auto;
    margin: auto;
    transform: translate(-110px, 0px);
  }

  .rules-modal {
    // width: 500px;
    // background: #1f2330;
    // background: linear-gradient(180deg, #111826 0%, #090f18 100%);
    // background: linear-gradient(270.03deg, rgba(17, 95, 0, 0.15) -154.88%, rgba(129, 129, 129, 0.15) -10.36%, rgba(64, 150, 45, 0.15) 155.58%);
    // background:linear-gradient(90deg,#232C21 0%,#2A4127 49.52%,#2D4D2A 79.28%,#2C4434 100%);
    border: 1px solid #355421;
    box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.25);
    border-radius: 10px;

    // padding: 20px 24px;
    color: #d7e0d1;
    max-width: 360px;
    max-height: 360px;
    overflow: auto;
  }

  .modal-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;
    position: sticky;
    top: 0;
    background: linear-gradient(90deg, #232C21 0%, #2A4127 49.52%, #2D4D2A 79.28%, #2C4434 100%);
    z-index: 1;
    padding: 20px 24px;
  }

  .title-group {
    display: flex;
    align-items: center;
    gap: 8px;

    h2 {
      font-size: 18px;
      font-weight: 700;
      color: #fff;
      margin: 0;
    }
  }

  .close-button {
    border: none;
    background: transparent;
    padding: 0;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .rules-list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .rules-list li {
    display: flex;
    gap: 8px;
    color: #c5cfbe;
    line-height: 1.4;
    font-size: 13px;
  }

  .rule-index {
    color: #9ef837;
    font-weight: 700;
    min-width: 20px;
  }

  .rule-text {
    flex: 1;
    text-transform: none; 
  }
`;
