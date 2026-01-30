import { useRef, useState } from "react";
import styles from "./InpurtText.module.scss";
type Props = {
    value: string;
    disabled: boolean;
    inputRef: (el: HTMLInputElement | null) => void;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    isCorrect?: any;
    isWrong?: any;
};
export default function InputText({ value, disabled, inputRef, onChange, isCorrect, isWrong }: Props) {
    return (
        <>

            <input
                type="text"
                maxLength={1}
                value={value}
                disabled={disabled}
                ref={inputRef}
                onChange={onChange}
                className={`  w-10 h-14
                                            text-center
                                            border-2
                                            rounded-md
                                            font-mono text-2xl
                                            outline-none
                                            transition-all duration-300
                                            border-orange-400
                                            ${isCorrect && styles.correctChar} ${isWrong && styles.wrongChar}
                                            `}
            />

        </>
    )
}