/**
 * 样式强约束（兴趣卡落地页主应用）：
 * 布局、间距、字号、圆角、阴影、颜色等静态视觉必须优先使用 TailwindCSS className；
 * 禁止用成片内联 style 或页面级 SCSS/CSS 承接可用 Tailwind 表达的样式。
 * 内联 style 仅用于运行时动态值（接口背景图、主题色 token、动态定位/尺寸）或必要 Taro 补丁。
 * 禁止固定 px 的 Tailwind 任意值（如 w-[340px]、text-[14px]）；优先 text-xs/sm/base/lg 等标准字号类。
 */
import { View, Text, Image } from '@tarojs/components'
import { useState } from 'react'
import { CustomNavSpace } from '@/components/custom-nav-space'
import emptyImage from '@/assets/empty.png'

export default function Index() {
  const [emptyImageFailed, setEmptyImageFailed] = useState(false)

  return (
    <View className="flex min-h-screen flex-col px-8">
      <CustomNavSpace />
      <View className="flex flex-1 items-center justify-center">
        <View className="flex w-full flex-col items-center text-center">
          {emptyImageFailed ? (
            <View className="mb-2 flex h-[4.6rem] w-[4.6rem] items-center justify-center bg-neutral-100">
              <Text className="text-sm text-neutral-400">暂无图片</Text>
            </View>
          ) : (
            <Image
              src={emptyImage}
              mode="aspectFit"
              className="mb-2 h-[4.6rem] w-[4.6rem]"
              onError={() => setEmptyImageFailed(true)}
            />
          )}
          <Text className="block text-base font-normal leading-6 text-neutral-500">
            这是一个空白的兴趣卡落地页示意
          </Text>
          <Text className="block text-base font-normal leading-6 text-neutral-500">
            你可以继续描述对兴趣卡落地页的需求～
          </Text>
        </View>
      </View>
    </View>
  )
}
