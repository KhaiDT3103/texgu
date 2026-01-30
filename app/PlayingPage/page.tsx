"use client";

import { useState } from "react";
import PlayArea from "@/components/TextPlayArea/TextPlayArea";
export default function GamePage() {

    // Demo dữ liệu (sau này lấy từ API)
    const data: any = {
        quote: "THAT FAILURE IS THE MOTHER OF SUCCESS",
        numberMap: {
            T: 21,
            H: 10,
            A: 35,
            F: 7,
            L: 58,
            S: 2,
            M: 67,
            O: 90,
            C: 14,
        },
        guess: 3,
        level: 1,

    }

    return (
        <div className="min-h-screen min-w-screen flex flex-col items-center justify-center bg-linear-to-br from-amber-100 to-orange-200 px-4">
            <PlayArea data={data} />
        </div>
    );
}
