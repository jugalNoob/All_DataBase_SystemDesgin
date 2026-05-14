A Wallet Transaction example is one of the best ways to practice database transactions for interviews. The idea is simple:

Money should never disappear.
If money is deducted from one wallet but not added to another → rollback.

We will build a very simple practice example.

1️⃣ Simple Wallet Model

models/wallet.model.js

import mongoose from "mongoose";

const walletSchema = new mongoose.Schema({
  name: String,
  balance: Number
});

export const Wallet = mongoose.model("Wallet", walletSchema);

2️⃣ Wallet Transfer Controller (Transaction)

controllers/wallet.controller.js

import mongoose from "mongoose";
import { Wallet } from "../models/wallet.model.js";

export const transferMoney = async (req, res) => {

  const { fromId, toId, amount } = req.body;

  const session = await mongoose.startSession();
  session.startTransaction();

  try {

    const sender = await Wallet.findById(fromId).session(session);
    const receiver = await Wallet.findById(toId).session(session);

    if (!sender || !receiver) {
      throw new Error("Wallet not found");
    }

    if (sender.balance < amount) {
      throw new Error("Insufficient balance");
    }

    // 1️⃣ Deduct money
    sender.balance -= amount;
    await sender.save({ session });

    // 2️⃣ Add money
    receiver.balance += amount;
    await receiver.save({ session });

    // Commit transaction
    await session.commitTransaction();
    session.endSession();

    res.json({
      message: "Transfer successful"
    });

  } catch (error) {

    await session.abortTransaction();
    session.endSession();

    res.status(500).json({
      error: error.message
    });
  }
};

3️⃣ Route

routes/wallet.routes.js

import express from "express";
import { transferMoney } from "../controllers/wallet.controller.js";

const router = express.Router();

router.post("/transfer", transferMoney);

export default router;

4️⃣ Example Data

Wallets in database:

UserA balance = 1000
UserB balance = 500


API request:

POST /transfer


Body

{
 "fromId":"USER_A_ID",
 "toId":"USER_B_ID",
 "amount":200
}


Result

UserA = 800
UserB = 700

5️⃣ Transaction Flow (Important)
Start Transaction
       │
       ▼
Check Sender Balance
       │
       ▼
Deduct Money
       │
       ▼
Add Money
       │
       ▼
Commit Transaction


If error:

Start Transaction
       │
Deduct Money
       │
Error
       │
Rollback Transaction

6️⃣ Why Transactions Are Important

Without transaction:

Deduct money from A
Server crash
Money not added to B


Money lost ❌

With transaction:

Deduct fails → rollback
Balance stays correct
