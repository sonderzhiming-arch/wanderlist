export const STATUS_META = {
  wishlist: { label: '想去', color: '#c9930f' },
  planning: { label: '计划中', color: '#1d6f66' },
  visited: { label: '已去过', color: '#5c6b4f' },
} as const;

export type Status = keyof typeof STATUS_META;

/** 部署 base，不带末尾斜杠，如「/wanderlist」 */
export const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** 2026-03-18 -> 「2026 年 3 月 18 日」（frontmatter 日期按 UTC 解析，故取 UTC 分量） */
export function formatDate(d: Date): string {
  return `${d.getUTCFullYear()} 年 ${d.getUTCMonth() + 1} 月 ${d.getUTCDate()} 日`;
}

/** 给 public/ 下的资源路径或站内链接加上部署 base 前缀 */
export function withBase(path: string): string {
  return `${BASE}/${path.replace(/^\/+/, '')}`;
}

/** [47.85, 88.13] -> 「47°51′N 88°08′E」，像地图集里的坐标标注 */
export function formatCoord([lat, lng]: readonly [number, number]): string {
  const part = (v: number, pos: string, neg: string) => {
    const a = Math.abs(v);
    const deg = Math.floor(a);
    let min = Math.round((a - deg) * 60);
    let d = deg;
    if (min === 60) {
      d += 1;
      min = 0;
    }
    return `${d}°${String(min).padStart(2, '0')}′${v >= 0 ? pos : neg}`;
  };
  return `${part(lat, 'N', 'S')} ${part(lng, 'E', 'W')}`;
}
