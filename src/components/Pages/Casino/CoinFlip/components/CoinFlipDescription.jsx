import React from "react";
import { useTranslation, Trans } from "react-i18next";

const CoinFlipDescription = () => {
    const { t } = useTranslation();
    const description = t("games.coinflip.description", { returnObjects: true }) || {};

    return (
        <div className="game-description">
            <h3 className="text-lg font-semibold mb-4 text-[#7AC753]">
                {description.howToPlayTitle}
            </h3>

            <div className="space-y-4 text-[#97B588]">
                <div>
                    <h4 className="font-semibold text-white mb-2">{description.manualModeTitle}</h4>
                    <ul className="list-disc list-inside space-y-1">
                        {description.manualModeRules?.map((rule, index) => (
                            <li key={index}>{rule}</li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h4 className="font-semibold text-white mb-2">{description.autoModeTitle}</h4>
                    <ul className="list-disc list-inside space-y-1">
                        {description.autoModeRules?.map((rule, index) => (
                            <li key={index}>{rule}</li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h4 className="font-semibold text-white mb-2">{description.multipliersTitle}</h4>
                    <ul className="list-disc list-inside space-y-1">
                        {description.multipliersList?.map((multiplier, index) => (
                            <li key={index}>{multiplier}</li>
                        ))}
                    </ul>
                </div>

                <div className="mt-4 p-3 bg-[rgba(122,199,83,0.1)] rounded-lg">
                    <p className="text-sm">
                        <span className="text-[#7AC753] font-semibold">{description.tips?.label}</span> {description.tips?.text}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default CoinFlipDescription;
