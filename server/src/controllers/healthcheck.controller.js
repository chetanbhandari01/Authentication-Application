import { ApiResponse } from "../utils/api-response.js";
import { asyncHandler } from "../utils/async-handler.js";

// const healthCheck = async(req,res,next)=>{
//     try{
//         res
//             .status(200)
//             .json(new ApiResponse(200,{message:"server is running"}))
//     }
//     catch (error){
//         next(err)
//     }
// }

//instead of writing try catch use these upper code same
const healthCheck = asyncHandler(async (req, res) => {
  res.status(200).json(new ApiResponse(200, { message: "server is running" }));
});

export { healthCheck };
