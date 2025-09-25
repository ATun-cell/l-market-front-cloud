import {calendarSignRebate, isCalendarSignRebate} from "@/apis";
import React, {useEffect, useState} from "react";
import { useAuth } from "@/app/context/AuthContext";

// @ts-ignore
export function CalendarSign({ handleRefresh }) {
    const [sign, setSign] = useState(false);
    const { authed, username, token } = useAuth();

    // 签到
    const calendarSignRebateHandle = async () => {
        if (!authed) {
            window.alert("请先登录！");
            return;
        }

        if (sign) {
            window.alert("今日已签到！");
            return;
        }

        const result = await calendarSignRebate(username, token);
        const { code, info }: { code: string; info: string } = await result.json();

        if (code !== "0000" && code !== "0003") {
            window.alert("日历签到返利接口调用失败 code:" + code + " info:" + info);
            return;
        }

        setSign(true);

        // 刷新父组件
        const timer = setTimeout(() => {
            handleRefresh();
        }, 150);

        return () => clearTimeout(timer);
    };

    // 查询今天是否已签到
    const isCalendarSignRebateHandle = async () => {
        if (!authed) return;

        const result = await isCalendarSignRebate(username, token);
        const { code, info, data }: { code: string; info: string; data: boolean } =
            await result.json();

        if (code !== "0000") {
            window.alert("判断是否签到接口调用失败 code:" + code + " info:" + info);
            return;
        }

        setSign(data);
    };

    useEffect(() => {
        isCalendarSignRebateHandle().then();
    }, [authed]);

    return (
        <div
            className="px-6 py-2 mb-8 text-white bg-green-600 rounded-full shadow-lg hover:bg-green-800 focus:outline-none focus:ring-2 focus:ring-blue-300"
            style={{ cursor: "pointer" }}
            onClick={calendarSignRebateHandle}
        >
            {sign ? "今日已签到" : "点击签到「获得抽奖次数」"}
        </div>
    );
}