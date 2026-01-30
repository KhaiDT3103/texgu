"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./TextPlayArea.module.scss";
import InputText from "../InputText/InputText";
import Swal from 'sweetalert2';
type Props = {
    data: {
        quote: string;
        numberMap: Record<string, number>;
        guess: number;
        level: number;
    }
}
export default function PlayArea({ data }: Props) {
    if (!data) return null;
    const words = data.quote.split(" ");
    // const chars = words.map((word) => word.split(""));
    const chars = data.quote.split("");
    // [
    //     "T", "H", "A", "T", " ",
    //     "F", "A", "I", "L", "U", "R", "E", " ",
    //     "I", "S", " ",
    //     "T", "H", "E", " ",
    //     "M", "O", "T", "H", "E", "R", " ",
    //     "O", "F", " ",
    //     "S", "U", "C", "C", "E", "S", "S"
    // ]
    const [inputs, setInputs] = useState<string[]>(
        chars.map((char) => (char === " " ? " " : ""))
    );
    const [correctMap, setCorrectMap] = useState<boolean[]>(
        chars.map(() => false)
    );
    const [wrongMap, setWrongMap] = useState<boolean[]>(
        chars.map(() => false)
    );
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
    // const [isCorrect, setIsCorrect] = useState(false);
    // const [hasHint, setHasHint] = useState(false);
    const [level, setLevel] = useState<number>(data.level);
    const [guess, setGuess] = useState<number>(data.guess);
    useEffect(() => {
        if (guess === 0) {
            Swal.fire("Thất Bại!", "Bạn đã thua", "warning").then(() => {
                window.location.reload();
            });
        }
    }, [guess]);
    const hasVietnameseTone = (char: string) => {
        return /[\u0300-\u036f]/.test(char.normalize("NFD"));
    };
    const focusNextInputs = (startIndex: number) => {
        for (let i = startIndex + 1; i < chars.length; i++) {
            if (chars[i] !== " " && !correctMap[i] && inputRefs.current[i]) {
                inputRefs.current[i]?.focus();
                break;
            }
        }
    }
    function splitVietnameseChar(character: string) {
        const normalized = character.normalize("NFD");

        const baseChar = normalized.replace(/[\u0300-\u036f]/g, "");
        const diacritics = normalized.match(/[\u0300-\u036f]/g)?.join("") || "";

        return {
            baseChar,
            diacritics
        };
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index: any, char: any) => {
        const value = e.target.value.toUpperCase();
        // if (!value) return;
        if (hasVietnameseTone(value) && value.length !== 1) {
            return;
        }
        const newInputs = [...inputs];
        newInputs[index] = value;
        setInputs(newInputs);
        const normalizeChar = char.normalize("NFC").toLocaleUpperCase("vi-VN");
        if (value === normalizeChar) {
            // const newCorrectmap = [...correctMap];
            // newCorrectmap[index] = true;
            // setCorrectMap(newCorrectmap);
            setCorrectMap((prev) => {
                const newCorrectmap = [...prev];
                newCorrectmap[index] = true;
                return newCorrectmap;
            })
            setWrongMap((prev) => {
                const newWrongmap = [...prev];
                newWrongmap[index] = false;
                return newWrongmap;
            })
            focusNextInputs(index);
        } else {
            setWrongMap((prev) => {
                const newWrongmap = [...prev];
                newWrongmap[index] = false;
                return newWrongmap;
            })
            setTimeout(() => {
                setWrongMap((prev) => {
                    const newWrongmap = [...prev];
                    newWrongmap[index] = true;
                    return newWrongmap;
                })
            }, 10);
            setTimeout(() => {
                const clearInputs = [...inputs];
                clearInputs[index] = "";
                setInputs(clearInputs);
            }, 1000);

            setGuess((prev) => Math.max(prev - 1, 0));
        }
    }
    return (
        <>
            {/* Header */}
            <div className="mb-6 text-orange-700 font-semibold tracking-wide">
                Level {level} · Score: 0 · Guess: {guess}
            </div>

            {/* Quote Box */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6 max-w-3xl">
                <div className="flex flex-wrap justify-center gap-2">

                    {chars.map((char: any, index: any) =>
                        char === " " ? (
                            <div key={index} className="w-4" />
                        ) : (

                            <div
                                key={index}
                                className="flex flex-col items-center w-10"
                            >
                                {/* Ô chữ */}
                                {char in data.numberMap ? (
                                    // 🔒 CHỮ BỊ ẨN
                                    <InputText
                                        value={inputs[index]}
                                        disabled={inputs[index] === char}
                                        inputRef={(el) => (inputRefs.current[index] = el)}
                                        onChange={(e) => { handleChange(e, index, char) }}
                                        isCorrect={correctMap[index]}
                                        isWrong={wrongMap[index]}
                                    />
                                ) : (
                                    // 🔓 CHỮ HIỂN THỊ LUÔN
                                    <div
                                        className="
                w-10 h-14
                flex items-center justify-center
                font-mono text-2xl rounded-md
                border-2 border-orange-400
              "
                                    >
                                        {char}
                                    </div>
                                )}

                                {/* Số gợi ý – CHỈ HIỆN KHI BỊ ẨN */}
                                {
                                    <div className="text-xs text-gray-500 mt-1">
                                        {data.numberMap[char]}
                                    </div>
                                }
                            </div>
                        )
                    )}
                </div>
            </div>
            {/* Buttons */}
            <div className="flex gap-4">
                <button
                    className="
            px-6 py-3
            bg-orange-500
            text-white
            rounded-lg
            shadow
            hover:bg-orange-600
            active:scale-95
            transition
            cursor-pointer
          "
                >
                    Submit
                </button>

                <button
                    className="
            px-6 py-3
            bg-white
            text-orange-600
            border border-orange-400
            rounded-lg
            hover:bg-orange-50
            active:scale-95
            transition
            cursor-pointer
          "
                >
                    Hint
                </button>
            </div>


        </>

    );
}
