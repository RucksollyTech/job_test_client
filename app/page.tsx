"use client"
import { useEffect, useState } from "react";
import { callComputeNumbers } from "./utils/wsClient";
import randIntGenerator from "./utils/randIntGen";
import Image from "next/image";

export default function Home() {
    const [result, setResult] = useState<number | string | null>(null);
    const [loading, setLoading] = useState(false);

    const handleClick = async () => {
        setLoading(true);
        let num1 = randIntGenerator()
        let num2 = randIntGenerator()
        while (num1 + num2 === 0){
            num2 = randIntGenerator()
        }

        try {
            const res = await callComputeNumbers(num1, num2);
            setResult(res);
            console.log(`Output: res`)
        } catch (err: any) {
            setResult("Error: " + err);
        }
        setLoading(false);
    };
    useEffect(()=>{
        const callMyFuncFirst = async()=>{
            await handleClick()
        }
        callMyFuncFirst()
    },[])
    return (
        <div className="flex justify-center items-center">
            <div className="pt-14">
                <h1>My we socket demo for cat show time</h1>

                <div className="py-10 flex gap-2">
                    <button onClick={handleClick} 
                    className="
                        max-w-[150px] bg-blue-500 
                        text-white p-2 rounded-xl
                        cursor-pointer
                    ">
                        Choosing cat
                    </button>
                    {loading && (
                        <div className="flex items-center justify-center">
                            <span className="text-red-500 text-sm">Wait, choosing cat...</span>
                        </div>
                    )}
                </div>

                {result !== null && <p>Result: {result}</p>}
                <div className="flex max-w-[400px] w-full h-[400px] py-10 px-5 justify-center items-center">
                    <Image
                        className="max-w-full max-h-full object-contain"
                        height={400}
                        width={400}
                        alt={`cat ${result}`}
                        src={`/images/${result}.jpg`}
                    />
                </div>
            </div>
        </div>
    );
}
