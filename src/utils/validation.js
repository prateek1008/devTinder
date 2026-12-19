const validator = require("validator");

const validateSignUpData = (req) => {
  const { firstName, lastName, emailId, password } = req.body;

  if (!firstName || !lastName) {
    throw new Error("Name is not valid!");
  } else if (firstName.length < 3 || firstName > 50) {
    throw new Error("FirstName should be 3 to 50 characters");
  } else if (!validator.isEmail(emailId)) {
    throw new Error("Email is not valid");
  } else if (!validator.isStrongPassword(password)) {
    throw new Error("Please enter a strong password");
  }
};

const validateEditProfileData = (req) => {
  const ALLOWED_FIELDS = [
    "firstName",
    "lastName",
    "age",
    "gender",
    "photoUrl",
    "about",
    "skills",
  ];

  const isUpdateAllowed = Object.keys(req.body).every((k) =>
    ALLOWED_FIELDS.includes(k),
  );

  return isUpdateAllowed;
  
};

const validateEditPasswordData = (req) => {
  const ALLOWED_FIELDS = [
    "password"
  ];

  const isUpdateAllowed = Object.keys(req.body).every((k) =>
    ALLOWED_FIELDS.includes(k),
  );

  return isUpdateAllowed;
  
};

module.exports = {
  validateSignUpData,
  validateEditProfileData,
  validateEditPasswordData
};
