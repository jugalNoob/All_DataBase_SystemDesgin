import { User } from "../../../model/mongodb/student.js"
export const mongofind = async (build, off, limit) => {
    try {

        const userfind = await User
            .find(build)
            .sort({ age: 1, _id: 1 })
            .skip(off)
            .limit(limit + 1)
            .lean();

        return userfind;

    } catch (error) {

        console.log(error);
        throw error;
    }
};