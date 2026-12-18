import crypto from "node:crypto";

const BUSINESS_UTC_OFFSET_MINUTES = -300; // Colombia (UTC-5)

export const parseTimeToMinutes = (timeStr) => {
  const [hours, mins] = timeStr.split(":").map(Number);
  return hours * 60 + mins;
};

export const formatMinutesToTime = (totalMinutes) => {
  const normalized = ((totalMinutes % (24 * 60)) + 24 * 60) % (24 * 60);
  const hh = String(Math.floor(normalized / 60)).padStart(2, "0");
  const mm = String(normalized % 60).padStart(2, "0");
  return `${hh}:${mm}`;
};

export const addMinutesToTime = (timeStr, minutes) =>
  formatMinutesToTime(parseTimeToMinutes(timeStr) + minutes);

/**
 * Computes exact UTC startAt/endAt timestamps for a local business date + HH:MM time.
 */
export const buildReservationWindow = (dateInput, horaInicio, durationMinutes = 90) => {
  const parsed = new Date(dateInput);
  const year = parsed.getUTCFullYear();
  const month = parsed.getUTCMonth();
  const day = parsed.getUTCDate();

  const startMinutes = parseTimeToMinutes(horaInicio);
  const endMinutes = startMinutes + durationMinutes;
  const horaFin = formatMinutesToTime(endMinutes);

  const offsetMs = BUSINESS_UTC_OFFSET_MINUTES * 60 * 1000;
  const startAt = new Date(
    Date.UTC(year, month, day, Math.floor(startMinutes / 60), startMinutes % 60, 0, 0) -
      offsetMs
  );
  const endAt = new Date(startAt.getTime() + durationMinutes * 60 * 1000);

  return {
    fechaUtc: new Date(Date.UTC(year, month, day, 0, 0, 0, 0)),
    startAt,
    endAt,
    horaFin,
    startMinutes,
    endMinutes,
  };
};

/**
 * Returns inclusive/exclusive UTC day bounds for date-based queries.
 */
export const getUtcDayRange = (dateInput) => {
  const parsed = new Date(dateInput);
  const startOfDay = new Date(
    Date.UTC(parsed.getUTCFullYear(), parsed.getUTCMonth(), parsed.getUTCDate(), 0, 0, 0, 0)
  );
  const endOfDay = new Date(startOfDay);
  endOfDay.setUTCDate(endOfDay.getUTCDate() + 1);
  return { startOfDay, endOfDay };
};

export const generateShortCode = (prefix = "FLR") => {
  const token = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `${prefix}-${token}`;
};
