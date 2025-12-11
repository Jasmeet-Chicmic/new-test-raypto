import React from "react";
import LimboDescription from "../Casino/Limbo/components/LimboDescription";
import BackButton from "../../Common/BackButton/BackButton";
import { ROUTES } from "../../../constants/routes";
import { GAMES_NAMES } from "../../../constants/constants";

const LimboPromotion = () => {
    return (
        <>
            <BackButton to={ROUTES.PROMOTIONS} title={GAMES_NAMES.LIMBO} />
            <LimboDescription />
        </>
    );
};

export default LimboPromotion;
