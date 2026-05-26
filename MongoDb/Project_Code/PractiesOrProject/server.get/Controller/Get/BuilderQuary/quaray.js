// utils/queryBuilder.js

export const buildStudentQuery = (queryParams) => {
  const {
    name,
    country,
    email,
    bio,
    bloodGroup,
    age,
    age_gte,
    age_lte,
    price,
    price_gte,
    price_lte,

    ones,
    twos,
  } = queryParams;

  const query = {};

//   if (name) {
//   query.$text = { $search: name };
// }
if (name) {
  query.name = { $regex: name, $options: "i" };
}

  if (country) query.country = { $regex: country, $options: "i" };
  if (email) query.email = { $regex: email, $options: "i" };
  if (bio) query.bio = { $regex: bio, $options: "i" };
  if (bloodGroup) query.bloodGroup = { $regex: bloodGroup, $options: "i" };

  ///v -------------------------------------->>>><><><>

  if(age) query.age=Number(age)
if (age) query.age = Number(age);
  if (age_gte || age_lte) {
    query.age = {};
    if (age_gte) query.age.$gte = Number(age_gte);
    if (age_lte) query.age.$lte = Number(age_lte);
  }



  // 🔹 Age Filters
  if (age) query.age = Number(age);
  if (age_gte || age_lte) {
    query.age = {};
    if (age_gte) query.age.$gte = Number(age_gte);
    if (age_lte) query.age.$lte = Number(age_lte);
  }

  // 🔹 Price Filters -0--------------------------------<><><><><><>

  if (price) query.price = Number(price);
  if (price_gte || price_lte) {
    query.price = {};
    if (price_gte) query.price.$gte = Number(price_gte);
    if (price_lte) query.price.$lte = Number(price_lte);
  }


   // 🔹 Hobbies (Multi search)
  if (ones && twos) {
    query.hobbies = { $in: [ones, twos] };
  }




  return query;
};