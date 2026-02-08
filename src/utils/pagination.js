export const paginate = ({ page = 1, limit = 10 }) => {
  const parsedPage = Math.max(1, parseInt(page));
  const parsedLimit = Math.max(1, parseInt(limit));
  const skip = (parsedPage - 1) * parsedLimit;

  return {
    limit: parsedLimit,
    skip,
    currentPage: parsedPage,
  };
};
