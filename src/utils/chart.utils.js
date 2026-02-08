export const groupByDate = (data, key = "createdAt") => {
  return data.reduce((acc, item) => {
    const date = new Date(item[key]).toISOString().split("T")[0];
    acc[date] = (acc[date] || 0) + 1;
    return acc;
  }, {});
};

export const formatChartData = (groupedData) => {
  return Object.entries(groupedData).map(([date, count]) => ({
    date,
    count,
  }));
};
