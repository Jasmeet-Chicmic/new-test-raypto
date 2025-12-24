import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import TabsGridLayout from "../../Common/TabsGridLayout/TabsGridLayout";
import PromotionCard from "../../Common/PromotionCard/PromotionCard";
import { PROMOTIONAL_GAMES } from "../../../assets/MockData/promotionalGames";

const TABS = [
  { id: "all", label: "All Promotions" },
  { id: "casino", label: "Casino" },
  { id: "poker", label: "Poker" },
  { id: "community", label: "Community" },
];

const Promotions = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("all");

  // Filter promotions based on active tab
  const filteredPromotions = useMemo(() => {
    if (activeTab === "all") {
      return PROMOTIONAL_GAMES;
    }
    return PROMOTIONAL_GAMES.filter((promo) => {
      if (Array.isArray(promo.category)) {
        return promo.category.includes(activeTab);
      }
      return promo.category === activeTab;
    });
  }, [activeTab]);

  const handleCardClick = (promotion) => {
    navigate(`/promotions/${promotion.slug}`);
  };

  const renderPromotionCard = (promotion) => (
    <PromotionCard
      key={promotion.id}
      promotion={{
        id: promotion.id,
        title: promotion.title,
        subtitle: promotion.subtitle,
        date: promotion.date,
        image: promotion.image,
      }}
      onClick={() => handleCardClick(promotion)}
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
