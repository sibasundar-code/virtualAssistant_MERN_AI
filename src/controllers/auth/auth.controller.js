import authService from "../../services/auth/auth.service.js";
import { SuccessResponse,ErrorResponse } from "../../config/server.response.js";
class AuthController{
/**
 * store user record
 * @param {*} req 
 * @param {*} res 
 * @returns 
 */
   static store = async (req, res) => {
  try {
    const user = await authService.StoreUser(req.body);
    return SuccessResponse(res, "Account created successfully", user);
  } catch (error) {
    return ErrorResponse(res, error);
  }
};

/**
 * login user and set token in cookies
*/
static login = async (req, res) => {
  try {
    const { user, token } = await authService.UserLogin(req.body);

    res.cookie("auth_token", token, {
      httpOnly: true, 
      secure: true,     
      sameSite: "strict", 
      maxAge: 5 * 24 * 60 * 60 * 1000 
    });

    return SuccessResponse(res, "Login successful", {
      user,
      token,
    });

  } catch (error) {
    return ErrorResponse(res, error);
  }
};


}
export default AuthController;