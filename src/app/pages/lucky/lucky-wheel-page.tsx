"use client";

import React, { useEffect, useRef, useState } from "react";
// @ts-ignore
import { LuckyWheel } from "@lucky-canvas/react";

import { queryRaffleAwardList, draw } from "@/apis";
import { RaffleAwardVO } from "@/types/RaffleAwardVO";
import { useAuth } from "@/app/context/AuthContext";

// @ts-ignore
export function LuckyWheelPage({ handleRefresh }) {
    const [prizes, setPrizes] = useState<any[]>([]);
    const { authed, token, username } = useAuth();
    const myLucky = useRef<any>();

    const [blocks] = useState([
        {
            padding: "10px",
            background: "#869cfa",
            imgs: [{ src: "https://bugstack.cn/images/system/blog-03.png" }],
        },
    ]);

    const [buttons] = useState([
        { radius: "40%", background: "#617df2" },
        { radius: "35%", background: "#afc8ff" },
        {
            radius: "30%",
            background: "#869cfa",
            pointer: true,
            fonts: [{ text: "开始", top: "-10px" }],
        },
    ]);



    // 查询奖品列表
    const queryRaffleAwardListHandle = async () => {
        const activityId = 100301
        const result = await queryRaffleAwardList(username!, activityId, token!);
        const { code, info, data } = await result.json();

        if (code !== "0000") {
            window.alert("获取抽奖奖品列表失败 code:" + code + " info:" + info);
            return;
        }

        // 设置奖品
        const prizes = data.map((award: RaffleAwardVO, index: number) => {
            const background = index % 2 === 0 ? "#e9e8fe" : "#b8c5f2";
            return {
                background,
                fonts: [{ id: award.awardId, text: award.awardTitle, top: "15px" }],
            };
        });
        setPrizes(prizes);
    };

    // 调用随机抽奖
    const randomRaffleHandle = async () => {
        const activityId = 100301

        const result = await draw(username!, activityId, token!);
        const { code, info, data } = await result.json();

        if (code !== "0000") {
            window.alert("随机抽奖失败 code:" + code + " info:" + info);
            return;
        }
        return data.awardIndex - 1;
    };

    useEffect(() => {
        if (!authed) return;
        queryRaffleAwardListHandle();
    }, [authed]);

    if (!authed) {
        return <div className="text-white">请先登录后再抽奖</div>;
    }

    return (
        <div>
            <LuckyWheel
                ref={myLucky}
                width="300px"
                height="300px"
                blocks={blocks}
                prizes={prizes}
                buttons={buttons}
                onStart={() => {
                    myLucky.current.play();
                    setTimeout(() => {
                        randomRaffleHandle().then((prizeIndex) => {
                            if (typeof prizeIndex === "number") {
                                myLucky.current.stop(prizeIndex);

                                const timer = setTimeout(() => {
                                    handleRefresh();
                                }, 550);

                                return () => clearTimeout(timer);
                            }
                        });
                    }, 2500);
                }}
                onEnd={(prize: any) => {
                    alert(
                        `恭喜你抽到【${prize.fonts[0].text}】奖品ID【${prize.fonts[0].id}】`
                    );
                }}
            />
        </div>
    );
}
