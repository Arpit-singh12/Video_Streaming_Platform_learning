const asyncHandler = (requestHandler) => {
    (req, res, next) {
        Promise.resolve(requestHandler).catch(error => next(error));
    }
};

export default asyncHandler;










// const asyncHandler = async (fn) => async (req, res, next) => {
//     try {
//         await fn(req, res, next);
//     } catch (error) {
//         console.status(error.code || 500).json({
//             success : false,
//             message : error.message || "Internal Server Error"
//         })
//     }
// };    

