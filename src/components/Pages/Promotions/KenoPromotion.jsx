import React from "react";
import KenoDescription from "../Casino/Keno/components/KenoDescription";
import BackButton from "../../Common/BackButton/BackButton";
import { ROUTES } from "../../../constants/routes";
import { GAMES_NAMES } from "../../../constants/constants";

const KenoPromotion = () => {
    return (
        <>
            <BackButton to={ROUTES.PROMOTIONS} title={GAMES_NAMES.KENO} />
            <KenoDescription />
        </>
    );
};

export default KenoPromotion;
