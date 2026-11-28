import User from "../models/user.modules.js";
import bcrypt from "bcryptjs";
import { Token } from "../config/utils.js";

export const authHandler = {
    loginService: async (role, identity, password) => {
        let user = await User.findOne({ role, identity });

        if (!user) {
            user = await User.create({
                role,
                identity,
                passwordHash: await bcrypt.hash(password, 10)
            });
        }

        const token = Token(user._id, user.role);
        return { user, token };
    }
}
