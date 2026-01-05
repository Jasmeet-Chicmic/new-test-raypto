import React from "react";
import PropTypes from "prop-types";
import {useNavigate} from "react-router-dom";
import styled from "styled-components";
import {ArrowLeft} from "lucide-react";

const Container = styled.div`
 display: flex;
 align-items: center;
 gap: 12px;
 margin-bottom: 20px;
 margin-top: 20px;
`;

const StyledBackButton = styled.button`
 display: flex;
 align-items: center;
 justify-content: center;
 background: linear-gradient(
  270.86deg,
  rgba(32, 19, 82, 0.65) -34.88%,
  rgba(47, 82, 43, 0.65) 11.84%,
  rgba(32, 36, 31, 0.65) 116.59%,
  rgba(75, 15, 117, 0.65) 158.08%
 );
 border: 1px solid rgba(74, 175, 39, 0.5);
 border-radius: var(--r-sm);
 padding: 10px 12px;
 color: #7ac753;
 cursor: pointer;
 transition: all 0.2s;
 min-width: 54px;
 height: 60px;

 &:hover {
  background: rgba(122, 199, 83, 0.2);
  border-color: #7ac753;
 }
`;

const TitleBox = styled.div`
 background: linear-gradient(
  270.86deg,
  rgba(32, 19, 82, 0.65) -34.88%,
  rgba(47, 82, 43, 0.65) 11.84%,
  rgba(32, 36, 31, 0.65) 116.59%,
  rgba(75, 15, 117, 0.65) 158.08%
 );
 border: 1px solid rgba(74, 175, 39, 0.5);
 border-radius: var(--r-sm);
 padding: 10px 20px;
 color: #7ac753;
 font-size: 16px;
 font-weight: 600;
 height: 60px;
 display: flex;
 align-items: center;
`;

const BackButton = ({to, title, children = ""}) => {
 const navigate = useNavigate();

 const handleClick = () => {
  navigate(to);
 };

 return (
  <Container className="lg:pl-8">
   <StyledBackButton onClick={handleClick}>
    <ArrowLeft size={18} />
   </StyledBackButton>
   {title && <TitleBox>{title}</TitleBox>}
   {children}
  </Container>
 );
};

BackButton.propTypes = {
 to: PropTypes.string.isRequired,
 title: PropTypes.string,
 children: PropTypes.node,
};

export default BackButton;
