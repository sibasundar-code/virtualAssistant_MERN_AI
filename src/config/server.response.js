export const SuccessResponse=(response,message,data=[],status=200)=>{
  return response.status(status).json({
      success:true,
      message,
      data
  });
}


export const ErrorResponse = (response, error) => {
  return response.status(error.statusCode || 500).json({
    success: false,
    message: error.message,
  });
};
