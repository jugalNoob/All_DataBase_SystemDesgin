
12. How Transactions work in MongoDB?

Example:

const session =


await mongoose.startSession();


session.startTransaction();




await session.commitTransaction();




await session.abortTransaction();

