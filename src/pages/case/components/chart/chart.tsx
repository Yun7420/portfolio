import type { Chart as ChartData } from '../../data'
import { Bars } from './bars'
import { Rating } from './rating'

/** 사례 데이터의 차트 종류에 맞춰 그린다 (라이브러리 없이) */
export function Chart({ chart }: { chart: ChartData }) {
  return chart.kind === 'bars' ? <Bars chart={chart} /> : <Rating chart={chart} />
}
