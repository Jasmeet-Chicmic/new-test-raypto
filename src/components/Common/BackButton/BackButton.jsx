import React from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { ArrowLeft } from "lucide-react";

const Container = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
`;

const StyledBackButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(122, 199, 83, 0.1);
  border: 1px solid #355421;
  border-radius: 6px;
  padding: 10px 12px;
  color: #7AC753;
  cursor: pointer;
  transition: all 0.2s;
  min-width: 44px;
  height: 44px;

  &:hover {
    background: rgba(122, 199, 83, 0.2);
    border-color: #7AC753;
  }
`;

const TitleBox = styled.div`
  background: rgba(122, 199, 83, 0.1);
  border: 1px solid #355421;
  border-radius: 6px;
  padding: 10px 20px;
  color: #7AC753;
  font-size: 14px;
  font-weight: 600;
  height: 44px;
  display: flex;
  align-items: center;
`;

const BackButton = ({ to, title, children = "" }) => {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate(to);
    };

    return (
        <Container>
            <StyledBackButton onClick={handleClick}>
                <ArrowLeft size={18} />
            </StyledBackButton>
            {title && <TitleBox>{title}</TitleBox>}
            {children}
        </Container>
    );
};

export default BackButton;

