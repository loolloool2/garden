const FOOT_CLEARANCE = 0.65;
export const DWELL_SECONDS = 1.5;

export function floorResponse(cell, visitor) {
  const dx = cell.x - visitor.x;
  const dy = cell.y - visitor.y;
  if (Math.hypot(dx, dy) < FOOT_CLEARANCE) return 'clear';
  const direction = visitor.dwell >= DWELL_SECONDS ? visitor.restDirection : visitor.direction;
  const along = dx * direction.x + dy * direction.y;
  const across = Math.abs(dx * direction.y - dy * direction.x);
  if (along >= -0.12 && along < 1.4 && across < 0.64) return 'clear';
  if (visitor.dwell < DWELL_SECONDS) return null;
  if (along >= -0.95 && along < 0.52 && across >= 0.68 && across <= 1.15) return 'back';
  if (along >= -1.35 && along < -0.7 && across < 0.94) return 'seat';
  return null;
}

export function footprintIsFlat(cells, x, y) {
  return !cells.some(cell => cell.h > 0.045 &&
    Math.hypot(Math.max(0, Math.abs(cell.x - x) - 0.2),
      Math.max(0, Math.abs(cell.y - y) - 0.2)) < 0.25);
}
