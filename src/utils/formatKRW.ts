// src/utils/formatKRW.ts
export function formatKRW(num: number) {
  return num.toLocaleString('ko-KR', { style: 'currency', currency: 'KRW' })
}