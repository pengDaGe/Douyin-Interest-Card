import { useCallback, useEffect, useRef, useState } from "react";
import { View, Text } from "@tarojs/components";
import { useLoad, useCardTaro } from "@tarojs/taro";
import {
  extractOpenCardLoadData,
  resolveCardData,
  type CardData,
  type OpenCardLoadData,
} from "@/services/card-data";
import "./index.css";

export default function IndexPage() {
  const taroRef = useRef<openCardTaro>();
  const mountedRef = useRef(true);
  const bootstrappedRef = useRef(false);
  const loadDataRef = useRef<OpenCardLoadData>();
  const [cardData, setCardData] = useState<CardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSelected, setIsSelected] = useState(false);

  useEffect(() => {
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const bootstrapCardData = useCallback(async () => {
    const taro = taroRef.current;
    if (!taro) {
      return;
    }

    const data = await resolveCardData(taro, loadDataRef.current);
    if (!mountedRef.current) {
      return;
    }
    setCardData(data ?? null);
    setIsLoading(false);
  }, []);

  const tryBootstrapCardData = useCallback(() => {
    if (bootstrappedRef.current || !taroRef.current) {
      return;
    }
    bootstrappedRef.current = true;
    void bootstrapCardData();
  }, [bootstrapCardData]);

  useLoad((...args: unknown[]) => {
    const query = args[0] as Record<string, unknown> | undefined;
    const data = args[1] as OpenCardLoadData | undefined;
    loadDataRef.current = extractOpenCardLoadData(query, data);
    tryBootstrapCardData();
  });

  useCardTaro((taro) => {
    taroRef.current = taro;
    tryBootstrapCardData();
  });

  const initialView = cardData?.views?.initial;

  return (
    <View className="widget-root">
      <View
        className="widget-body widget-adaptive"
        __lynx_timing_flag="__lynx_timing_actual_fmp"
        onClick={() => {
          if (cardData) setIsSelected((selected) => !selected);
        }}
      >
        <Text className="widget-state-message">
          {cardData
            ? isSelected
              ? "已选择，可继续查看"
              : initialView?.highlight ?? "从这里开始补充卡片的核心内容。"
            : isLoading ? "正在加载卡片内容～" : "暂无卡片内容"}
        </Text>
      </View>
    </View>
  );
}
