export const exhibits = [
  {
    bug: (a: number, b: number) => a + b,
    fix: (a: number, b: number) =>
      (Math.round(a * 100) + Math.round(b * 100)) / 100,
  },
  {
    bug: (pending: boolean) => true,
    fix: (pending: boolean) => !pending,
  },
  {
    bug: (birthday: string, offset: number) => {
      const midnight = Date.parse(birthday)
      return new Date(midnight + offset * 3600000)
        .toISOString().slice(0, 10)
    },
    fix: (birthday: string, offset: number) => birthday,
  },
  {
    bug: (key: string, composing: boolean) => key === 'Enter',
    fix: (key: string, composing: boolean) =>
      key === 'Enter' && !composing,
  },
  {
    bug: (success: boolean) => success ? '已完成' : '加载中…',
    fix: (success: boolean) => success ? '已完成' : '加载失败，请重试',
  },
  {
    bug: (responseId: number, latestId: number) => true,
    fix: (responseId: number, latestId: number) =>
      responseId === latestId,
  },
  {
    bug: (id: string) => String(Number(id)),
    fix: (id: string) => id,
  },
] as const
