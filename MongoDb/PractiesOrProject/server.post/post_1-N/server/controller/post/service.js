import { user } from '../../model/order_Schema/user.js';

export const createUserService = async (data) => {
  return await user.create(data);
};
