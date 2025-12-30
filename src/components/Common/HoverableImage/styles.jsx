import styled, {keyframes} from "styled-components";

export const fadeAndSlideIn = keyframes`
  0% {
    transform: translateY(10px);
    opacity: 0;
  }
  100% {
    transform: translateY(0);
    opacity: 1;
  }
`;

export const fadeAndSlideDown = keyframes`
  100% {
    transform: translateY(10px);
    opacity: 1;
  }
  0% {
    transform: translateY(0);
    opacity: 0;
  }
`;

export const generateAnimationDelayCSS = (
 startIndex,
 delayIncrease,
 elements
) => {
 let css = "";
 let delay;
 for (let i = 1; i <= elements; i++) {
  delay = i % 3 === 0 ? i * delayIncrease : delay;
  css += `
      &:nth-of-type(${startIndex}n + ${i}) {
        animation-delay: ${delay}s;
      }
    `;
 }

 return css;
};

export const StyledHoverableImage = styled.div`
 animation: 0.2s ease-out 0s 1 normal backwards running ${fadeAndSlideIn};
 ${generateAnimationDelayCSS(3, 0.02, 100)}

 position: relative;
 display: flex;
 width: 100%;
 height: 100%;
 padding-bottom: 140%;
 border-radius: 8px;
 transition: transform 0.3s ease;

 &:hover {
  transform: translateY(-10px);
  cursor: pointer;
 }

 .image-card {
  position: absolute;
  top: 0px;
  left: 0px;
  width: 100%;
  height: 100%;
  border-radius: 8px;
  object-fit: cover;
  cursor: pointer;
 }
`;

export const StyledHoverableImgMainHome = styled.div`
 animation: 0.2s ease-out 0s 1 normal backwards running ${fadeAndSlideIn};
 ${generateAnimationDelayCSS(3, 0.02, 100)}

 position: relative;
 display: flex;
 width: 100%;
 height: 100%;
 padding-top: 20px;
 border-radius: 8px;
 transition: transform 0.3s ease;

 &:hover {
  transform: translateY(-10px);
  cursor: pointer;
 }

 .image-card {
  border-radius: 8px;
  max-width: none;
  object-fit: cover;
  cursor: pointer;
  // max-width: 100% !important;
  width: 100%;
  // min-width: 140px;

  @media screen and (max-width: 500px) {
  //  min-width: 95px;
  }
 }

 .maintenance-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  z-index: 10;
  padding: 10px;
  text-align: center;

  .maintenance-icon {
   width: 40px;
   height: 40px;
   margin-bottom: 8px;
   filter: drop-shadow(0 0 5px rgba(122, 199, 83, 0.5));
  }

  .maintenance-text {
   color: #7ac753;
   font-size: 14px;
   font-weight: 700;
   text-transform: uppercase;
   letter-spacing: 1px;
  }
 }

 .disabled-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  border-radius: 8px;
  z-index: 5;
  pointer-events: none;
 }

 .grey-out {
  filter: grayscale(100%) brightness(0.7);
 }
`;

export const StyledPlayingCount = styled.div`
 display: flex;
 align-items: center;
 justify-content: center;
 gap: 6px;
 margin-top: 8px;
 color: #fff;
 font-size: 14px;
 font-weight: 500;

 .status-indicator {
  width: 8px;
  height: 8px;
  border-radius: var(--r-50);
  background: #00ff85;
  display: inline-block;
  flex-shrink: 0;
 }

 .count-number {
  font-weight: 700;
  color: #fff;
 }

 .playing-text {
  font-weight: 400;
  color: #fff;
 }
`;
