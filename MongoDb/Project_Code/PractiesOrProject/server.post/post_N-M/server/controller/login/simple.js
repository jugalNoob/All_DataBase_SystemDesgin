
import  {schemalogin} from '../../model/login/student.js'

export const logins = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await schemalogin.findOne({ email });

        if (!user) {
            return res.status(404).send("Check email");
        }

        if (password !== user.password) {
            user.logincount[0].count += 1;

            await user.save();

            return res.status(401).json({
                message: "Check your password",
                failedAttempts: user.logincount[0].count
            });
        }
        user.logincount[0].type2.response = "complete";
        user.save()

        return res.status(200).json({
            message: "Login successful"
        });

    } catch (error) {
        console.error(error);
        return res.status(500).send("Server error");
    }
};
