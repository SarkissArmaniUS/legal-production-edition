"use client";
import { useEffect } from "react";

const SEND_TO = "AW-18597906301/KGimCK2qm8MdEP2OlqRF";

export function AdsConversion() {
    useEffect(() => {
        if (sessionStorage.getItem("ads_conv_sent")) return; // page refresh doesn't count again
        window.gtag?.("event", "conversion", { send_to: SEND_TO });
        sessionStorage.setItem("ads_conv_sent", "1");
    }, []);
    return null;
}