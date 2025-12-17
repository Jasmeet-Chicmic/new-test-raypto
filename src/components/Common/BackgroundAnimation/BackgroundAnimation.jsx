import { useEffect, useState } from "react";

const BackgroundAnimation = () => {
    const [showBgAnimation, setShowBgAnimation] = useState(false);
    useEffect(() => {
        const timer = setTimeout(() => {
            setShowBgAnimation(true);
          

        }, 10000);
        return () => {
            clearTimeout(timer);
        }
    }, [])
    return (
        <>
            {showBgAnimation && (
                <div className="bg-animation">
                    <div className="circle circle1"></div>
                    <div className="circle circle2"></div>
                </div>
            )}
        </>
    )
}

export default BackgroundAnimation