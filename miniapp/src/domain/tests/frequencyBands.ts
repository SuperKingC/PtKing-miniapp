export function frequencyBands20(low: string, middle: string, high: string) {
  return [
    { min: 0, max: 25, reportId: low },
    { min: 26, max: 34, reportId: middle },
    { min: 35, max: 60, reportId: high },
  ]
}
