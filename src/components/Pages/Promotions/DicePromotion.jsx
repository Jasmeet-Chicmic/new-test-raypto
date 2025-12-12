import React from "react";
import DiceDescription from "../Casino/Dice/components/DiceDescription";
import BackButton from "../../Common/BackButton/BackButton";
import OtherPopularArticles from "../../Common/OtherPopularArticles/OtherPopularArticles";
import { ROUTES } from "../../../constants/routes";
import { GAMES_NAMES } from "../../../constants/constants";

const DicePromotion = () => {
    return (
        <>
            <BackButton to={ROUTES.PROMOTIONS} title={GAMES_NAMES.DICE} />
            <DiceDescription />
            <OtherPopularArticles excludeGameType="dice" />
        </>
    );
};

export default DicePromotion;

