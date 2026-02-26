export function haversineDistance(
  coord1: [number, number],
  coord2: [number, number],
): number {
  const R = 6371000;
  const [lng1, lat1] = coord1;
  const [lng2, lat2] = coord2;

  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

export function nearestPointOnLine(
  point: [number, number],
  lineCoords: [number, number][],
): number {
  let minDist = Infinity;
  let nearestIdx = 0;

  for (let i = 0; i < lineCoords.length; i++) {
    const dist = haversineDistance(point, lineCoords[i]);
    if (dist < minDist) {
      minDist = dist;
      nearestIdx = i;
    }
  }

  return nearestIdx;
}
