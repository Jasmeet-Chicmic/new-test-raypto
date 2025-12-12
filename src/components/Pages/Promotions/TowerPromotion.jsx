import React from "react";
import TowerDescription from "../Casino/Tower/components/TowerDescription";
import BackButton from "../../Common/BackButton/BackButton";
import OtherPopularArticles from "../../Common/OtherPopularArticles/OtherPopularArticles";
import { ROUTES } from "../../../constants/routes";
import { GAMES_NAMES } from "../../../constants/constants";

const TowerPromotion = () => {
    return (
        <>
            <BackButton to={ROUTES.PROMOTIONS} title={GAMES_NAMES.DRAGON_TOWER} />
            <TowerDescription />
            <OtherPopularArticles excludeGameType="tower" />
        </>
    );
};

export default TowerPromotion;

