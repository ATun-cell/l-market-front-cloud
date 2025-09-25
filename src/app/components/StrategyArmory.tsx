import {activityStrategyArmory} from "@/apis";
import { useAuth } from "@/app/context/AuthContext";
import {useState} from "react";
export function StrategyArmory() {
    const activityId = 100301
    const { authed, username, token } = useAuth();
    const [loading, setLoading] = useState(false);
    const strategyArmoryHandle = async () => {

        if (!authed) {
            window.alert("请先登录再操作！");
            return;
        }
        if (loading) return; // 防止重复点击
        setLoading(true);
        try {
            const res = await activityStrategyArmory(activityId, token);
            const { code, info }: { code: string; info: string } = await res.json();

            if (code !== "0000") {
                window.alert("策略装配失败 ❌ code:" + code + " info:" + info);
                return;
            }

            window.alert("✅ 策略装配完成，开始体验吧！");
        } catch (err) {
            console.error("strategyArmoryHandle error:", err);
            window.alert("请求异常，请稍后再试！");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div
            className="px-6 py-2 mb-8 text-white bg-yellow-600 rounded-full shadow-lg hover:bg-yellow-800 focus:outline-none focus:ring-2 focus:ring-blue-300"
            style={{cursor: "pointer"}}
            onClick={strategyArmoryHandle}
        >
            装配抽奖「测试前点击预热数据」
        </div>
    );
}
