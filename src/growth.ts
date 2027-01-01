export const stages = [
  { id: 'seed', at: 0, title: 'Khu vườn <i>điều ước</i>', action: 'Gieo hạt', busy: 'Đang gieo hạt…' },
  { id: 'sprout', at: 3, title: 'Mầm <i>đầu tiên</i>', action: 'Đón nắng', busy: 'Mầm đang vươn lên…' },
  { id: 'sapling', at: 5, title: 'Cây <i>non</i>', action: 'Để cây lớn lên', busy: 'Cây đang đâm cành…' },
  { id: 'buds', at: 10, title: 'Mùa <i>ươm nụ</i>', action: 'Đánh thức hoa', busy: 'Hoa đang nở…' },
  { id: 'bloom', at: 13, title: 'Chúc mừng sinh nhật <i>An</i>', action: 'Về hạt giống', busy: '' },
]

export function createJourney(view: string | null) {
  let index = Math.max(0, stages.findIndex(stage => stage.id === view))
  let start: number | undefined
  return {
    get stage() { return stages[index] },
    get busy() { return start !== undefined },
    advance(now: number) {
      if (start !== undefined) return
      if (index === stages.length - 1) index = 0
      else start = now
    },
    sample(now: number, reduced: boolean) {
      if (start === undefined) return stages[index].at
      const elapsed = Math.max(0, now - start) / 1000
      const time = stages[index].at + elapsed
      if (!reduced && time < stages[index + 1].at) return time
      start = undefined
      return stages[++index].at
    },
  }
}

export function ease(x: number) {
  const f = Math.max(0, Math.min(1, x))
  return f * f * (3 - 2 * f)
}

export function plantingPose(t: number) {
  return {
    fall: ease(t / 1.15),
    lift: 0.23 * Math.sin(Math.PI * ease(t / 0.55)),
    sprout: ease((t - 1.15) / 1.6),
    sapling: ease((t - 3) / 2),
    distance: ease((t - 5) / 3.6),
    trunk: ease((t - 5) / 2.7),
    branches: ease((t - 6.4) / 2.1),
    leaves: ease((t - 8.25) / 1.05),
    buds: ease((t - 9.15) / 0.85),
    flowers: ease((t - 10) / 3),
  }
}
