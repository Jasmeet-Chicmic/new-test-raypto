import React, {useState, useMemo} from "react";
import {useNavigate} from "react-router-dom";
import {useTranslation} from "react-i18next";
import TabsGridLayout from "../../Common/TabsGridLayout/TabsGridLayout";
import PromotionCard from "../../Common/PromotionCard/PromotionCard";
import {
 PROMOTIONAL_GAMES,
 getLocalizedContent,
} from "../../../assets/MockData/promotionalGames";

const Promotions = () => {
 const navigate = useNavigate();
 const {t, i18n} = useTranslation();
 const [activeTab, setActiveTab] = useState("all");
 const currentLang = i18n.language?.split("-")[0] || "en";

 // Promotions tabs with translation keys
 const TABS = useMemo(
  () => [
   {id: "all", label: t("promotions.tabs.all")},
   {id: "casino", label: t("promotions.tabs.casino")},
   {id: "poker", label: t("promotions.tabs.poker")},
   {id: "community", label: t("promotions.tabs.community")},
  ],
  [t]
 );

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

 // Transform promotion data with localized content
 const renderPromotionCard = (promotion) => (
  <PromotionCard
   key={promotion.id}
   promotion={{
    id: promotion.id,
    title: getLocalizedContent(promotion.title, currentLang),
    subtitle: getLocalizedContent(promotion.subtitle, currentLang),
    date: promotion.date,
    image: promotion.image,
   }}
   onClick={() => handleCardClick(promotion)}
  />
 );

 return (
  <TabsGridLayout
   title={t("promotions.title")}
   tabs={TABS}
   activeTab={activeTab}
   onTabChange={setActiveTab}
   items={filteredPromotions}
   renderCard={renderPromotionCard}
   emptyMessage={t("promotions.emptyMessage")}
   containerClassName="page-promotions"
  />
 );
};

export default Promotions;
