import { Network } from '@/network'
import type { DyCardApiResponse } from '../../card-data/types'

export async function loadCardPayload(taro: openCardTaro, allowNetwork = true): Promise<string | null> {
  if (!allowNetwork) {
    return null
  }
  try {
    const res = await Network.request<DyCardApiResponse>(taro, {
      url: '/api/dy_card/data',
      method: 'GET',
    })
    const body = res?.data
    return body?.success && typeof body.data === 'string' ? body.data : null
  } catch (error) {
    console.error('[fetchCardData] request failed', error)
    return null
  }
}
