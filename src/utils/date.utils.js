export const getStartOfDay = (date = new Date()) => {
  return new Date(date.setHours(0, 0, 0, 0));
};

export const getEndOfDay = (date = new Date()) => {
  return new Date(date.setHours(23, 59, 59, 999));
};

export const getDateRange = (days = 7) => {
  const end = new Date();
  const start = new Date();
  start.setDate(start.getDate() - days);
  return { start, end };
};
