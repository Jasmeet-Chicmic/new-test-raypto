import React from "react";
import KenoDescription from "../Casino/Keno/components/KenoDescription";
import BackButton from "../../Common/BackButton/BackButton";
import OtherPopularArticles from "../../Common/OtherPopularArticles/OtherPopularArticles";
import { ROUTES } from "../../../constants/routes";
import { GAMES_NAMES } from "../../../constants/constants";

const KenoPromotion = () => {
    return (
        <>
            <BackButton to={ROUTES.PROMOTIONS} title={GAMES_NAMES.KENO} />
            <KenoDescription />
            <OtherPopularArticles excludeGameType="keno" />
        </>
    );
};

export default KenoPromotion;

