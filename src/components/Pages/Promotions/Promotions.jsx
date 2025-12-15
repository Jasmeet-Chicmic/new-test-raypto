import React, { useState, useMemo } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import PromotionCard from "../../Common/PromotionCard/PromotionCard";
import { PROMOTIONAL_GAMES } from "../../../assets/MockData/promotionalGames";

const PageContainer = styled.div`
  @media (max-width: 768px) {
    padding: 16px;
  }
`;

const Header = styled.div`
  margin-bottom: 00px;
`;

const Title = styled.h1`
  font-size: 26px;
  font-weight: 600;
  color: #7AC753;
  margin: 20px 0;

  @media (max-width: 768px) {
    font-size: 20px;
  }
`;

const TabsContainer = styled.div`
  display: inline-flex;
  gap: 12px;
  margin-bottom: 30px;
  overflow-x: auto;
  padding-bottom: 8px;
  background: rgba(0, 0, 0, 0.2);
  border: 1px solid #667066;
  border-radius: var(--r-sm);
  padding: 10px;

  &::-webkit-scrollbar {
    height: 4px;
  }

  &::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.05);
    border-radius: 2px;
  }

  &::-webkit-scrollbar-thumb {
    background: #7AC753;
    border-radius: 2px;
  }
`;

const Tab = styled.button`
  background: ${(props) =>
        props.$active
            ? "linear-gradient(180deg, #3b9b00 3.17%, #9ef837 100%)"
            : "transparent"};
  border: ${(props) => (props.$active ? "none" : "1px solid #00000033")};
  border-radius: var(--r-sm);
  box-shadow: ${(props) =>
        props.$active
            ? "0px 0px 6px rgba(132, 23, 201, 0.25), inset 0px 2px 4px #c9ffb1, inset 0px -4px 0px #48ae25"
            : "none"};
  padding: 10px 24px;
  color: ${(props) => (props.$active ? "#ffffff" : "#7AC753")};
  font-weight: 600;
  font-size: 16px;
  line-height: 19px;
  text-align: center;
  text-shadow: ${(props) => (props.$active ? "0px 2px 3px rgba(45, 114, 13, 0.6)" : "none")};
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;

  &:hover {
    background: ${(props) =>
        props.$active
            ? "linear-gradient(180deg, #3b9b00 3.17%, #9ef837 100%)"
            : "rgba(122, 199, 83, 0.1)"};
  }
`;

const GridContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
  width: 100%;

  @media (max-width: 1200px) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: #97B588;
  font-size: 16px;
  grid-column: 1 / -1;
`;

const TABS = [
    { id: "all", label: "All Promotions" },
    { id: "casino", label: "Casino" },
    { id: "community", label: "Community" },
    { id: "poker", label: "Poker" },
];

const Promotions = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState("all");

    // Filter promotions based on active tab
    const filteredPromotions = useMemo(() => {
        if (activeTab === "all") {
            return PROMOTIONAL_GAMES;
        }
        return PROMOTIONAL_GAMES.filter((promo) => promo.category === activeTab);
    }, [activeTab]);

    const handleCardClick = (promotion) => {
        // Navigate to the promotion detail page
        navigate(promotion.route);
    };

    return (
        <>
        <div className="">
          <PageContainer className="custom-container page-promotions">
              <Header>
                  <Title className="page-title">Promotions</Title>
                  <TabsContainer className="page-tabs">
                      {TABS.map((tab) => (
                          <Tab
                              key={tab.id}
                              $active={activeTab === tab.id}
                              onClick={() => setActiveTab(tab.id)}
                          >
                              {tab.label}
                          </Tab>
                      ))}
                  </TabsContainer>
              </Header>

              <GridContainer>
                  {filteredPromotions.length > 0 ? (
                      filteredPromotions.map((promotion) => (
                          <PromotionCard
                              key={promotion.id}
                              promotion={promotion}
                              onClick={handleCardClick}
                          />
                      ))
                  ) : (
                      <EmptyState>No promotions available in this category.</EmptyState>
                  )}
              </GridContainer>
          </PageContainer>
        </div>
        </>
    );
};

export default Promotions;
