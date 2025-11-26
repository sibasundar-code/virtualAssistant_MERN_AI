import { User } from "../../models/user.model.js";
import AppError from "../../config/app.error.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
class AuthService {
 /**
  * user record store service
  * */   
  StoreUser = async (data) => {
    try {
      if(!data){
         throw new AppError("all Feilds are required!",400);
      }  
      const { name, email, password } = data;
      if(!name) throw new AppError("name is required",400);
      if(!email) throw new AppError("email is required",400);
      if(!password) throw new AppError("password is required",400);
      const emailExist = await User.findOne({ email });
      if (emailExist) {
        throw new AppError("Email already exists! Please use a unique email.", 409);
      }
      if (password.length < 8) {
        throw new AppError("Password must be at least 8 characters!", 400);
      }
      const hashPassword = await bcrypt.hash(password, 10);
      const user = new User({
        name,
        email,
        password: hashPassword,
      });
      await user.save();
      return user;
    } catch (error) {
      throw error;
    }
  };
  /**
   * user login and generate the token
   * */
 UserLogin = async (data) => {
  try {
    if (!data) throw new AppError("All fields are required!", 400);
    const { email, password } = data;

    if (!email) throw new AppError("Email is required", 400);
    if (!password) throw new AppError("Password is required", 400);
    const user = await User.findOne({ email });
    if (!user) throw new AppError("User not found", 404);
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new AppError("Invalid password", 401);
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "5d" }
    );
    
    return { user, token };

  } catch (error) {
    throw error;
  }
};

}

export default new AuthService();