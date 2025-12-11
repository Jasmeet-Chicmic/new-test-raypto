import React from "react";
import { MinesDescription } from "../Casino/Mines/components";
import BackButton from "../../Common/BackButton/BackButton";
import { ROUTES } from "../../../constants/routes";
import { GAMES_NAMES } from "../../../constants/constants";

const MinesPromotion = () => {
    return (
        <>
            <BackButton to={ROUTES.PROMOTIONS} title={GAMES_NAMES.MINES} />
            <MinesDescription />
        </>
    );
};

export default MinesPromotion;
