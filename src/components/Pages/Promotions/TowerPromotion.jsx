import React from "react";
import TowerDescription from "../Casino/Tower/components/TowerDescription";
import BackButton from "../../Common/BackButton/BackButton";
import OtherPopularArticles from "../../Common/OtherPopularArticles/OtherPopularArticles";
import { ROUTES } from "../../../constants/routes.constants";
import { GAMES_NAMES } from "../../../constants/constants";

const TowerPromotion = () => {
    return (
        <>
            <div className="custom-container">
                <BackButton to={ROUTES.PROMOTIONS} title={GAMES_NAMES.DRAGON_TOWER} />
                <div className="bg-[linear-gradient(270.03deg,rgba(17,95,0,0.15)_-154.88%,rgba(129,129,129,0.15)_-10.36%,rgba(64,150,45,0.15)_155.58%)] border border-[#355421]   shadow-[0px_4px_15px_rgba(0,0,0,0.25)] backdrop-blur-[35px] rounded-[6px]">
                    <TowerDescription />
                </div>
                <OtherPopularArticles excludeGameType="tower" />
            </div>
        </>
    );
};

export default TowerPromotion;

