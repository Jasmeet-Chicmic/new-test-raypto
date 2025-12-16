import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import TabsGridLayout from "../../Common/TabsGridLayout/TabsGridLayout";
import PromotionCard from "../../Common/PromotionCard/PromotionCard";
import { PROMOTIONAL_GAMES } from "../../../assets/MockData/promotionalGames";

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
    navigate(promotion.route);
  };

  const renderPromotionCard = (promotion) => (
    <PromotionCard
      key={promotion.id}
      promotion={promotion}
      onClick={handleCardClick}
    />
  );

  return (
    <TabsGridLayout
      title="Promotions"
      tabs={TABS}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      items={filteredPromotions}
      renderCard={renderPromotionCard}
      emptyMessage="No promotions available in this category."
      containerClassName="page-promotions"
    />
  );
};

export default Promotions;
