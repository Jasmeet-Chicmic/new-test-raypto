import React from "react";
import DiceDescription from "../Casino/Dice/components/DiceDescription";
import BackButton from "../../Common/BackButton/BackButton";
import OtherPopularArticles from "../../Common/OtherPopularArticles/OtherPopularArticles";
import { ROUTES } from "../../../constants/routes.constants";
import { GAMES_NAMES } from "../../../constants/constants";

const DicePromotion = () => {
    return (
        <>
            <div className="custom-container ">
                <BackButton to={ROUTES.PROMOTIONS} title={GAMES_NAMES.DICE} />
                <div className="bg-[linear-gradient(270.03deg,rgba(17,95,0,0.15)_-154.88%,rgba(129,129,129,0.15)_-10.36%,rgba(64,150,45,0.15)_155.58%)] border border-[#355421]   shadow-[0px_4px_15px_rgba(0,0,0,0.25)] backdrop-blur-[35px] rounded-[6px]">
                    <DiceDescription />
                </div>
                <OtherPopularArticles excludeGameType="dice" />
            </div>
        </>
    );
};

export default DicePromotion;

