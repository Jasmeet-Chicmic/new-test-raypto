import React from "react";
import LimboDescription from "../Casino/Limbo/components/LimboDescription";
import BackButton from "../../Common/BackButton/BackButton";
import OtherPopularArticles from "../../Common/OtherPopularArticles/OtherPopularArticles";
import { ROUTES } from "../../../constants/routes.constants";
import { GAMES_NAMES } from "../../../constants/constants";

const LimboPromotion = () => {
    return (
        <>
            <div className="custom-container">
                <BackButton to={ROUTES.PROMOTIONS} title={GAMES_NAMES.LIMBO} />
                <div className="bg-[linear-gradient(270.03deg,rgba(17,95,0,0.15)_-154.88%,rgba(129,129,129,0.15)_-10.36%,rgba(64,150,45,0.15)_155.58%)] border border-[#355421]   shadow-[0px_4px_15px_rgba(0,0,0,0.25)] backdrop-blur-[35px] rounded-[6px]">
                    <LimboDescription />
                </div>
                <OtherPopularArticles excludeGameType="limbo" />
            </div>
        </>
    );
};

export default LimboPromotion;

