"use client";

import React, { useEffect, useState } from "react";
import { queryUserActivityAccount } from "@/apis";
import { UserActivityAccountVO } from "@/types/UserActivityAccountVO";
import { useAuth } from "@/app/context/AuthContext";

export function ActivityAccount({ refresh }: { refresh: number }) {
    const [dayCount, setDayCount] = useState<number>(0);
    const [loading, setLoading] = useState<boolean>(false);
    const { authed, username, token } = useAuth();

    const queryUserActivityAccountHandle = async () => {
        if (!authed) return; // 未登录不查询

        try {
            setLoading(true);
            const activityId = 100301

            const result = await queryUserActivityAccount(username, activityId, token);
            const {code, info, data}: { code: string; info: string; data: UserActivityAccountVO } = await result.json();


            if (code !== "0000") {
                window.alert("查询活动账户额度失败 code:" + code + " info:" + info);
                return;
            }

            // 更新日可抽奖次数
            setDayCount(data.dayCountSurplus);
        } catch (err) {
            console.error("查询账户失败:", err);
            window.alert("网络异常，请稍后重试");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        queryUserActivityAccountHandle();
    }, [refresh, authed]);

    if (!authed) return null; // 未登录直接不显示

    return (
        <div
            className="px-6 py-2 mb-8 text-white bg-yellow-500 rounded-full shadow-lg hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-blue-300"
            style={{ cursor: "pointer" }}
        >
            {loading ? "加载中..." : `今日可抽奖 ${dayCount} 次`}
        </div>
    );
}
