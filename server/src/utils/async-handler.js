//directly copy in any project and use it see
const asyncHandler = (requestHandler) => {
  return (req, res, next) => {
    Promise.resolve(requestHandler(req, res, next)).catch((err) => next(err));
  };
};

// const asyncHandler = (requestHandler) => {
//   return (req, res, next) => {
//     if (typeof next !== "function") {
//       throw new Error("asyncHandler used outside Express middleware");
//     }
//     Promise.resolve(requestHandler(req, res, next)).catch(next);
//   };
// };

export { asyncHandler };
