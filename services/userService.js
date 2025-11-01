export default function userService() {
  const createOTPCode = (length = 5) => {
    let otp = "";
    for (let i = 0; i < length; i++) {
      otp += Math.floor(Math.random() * 10); // chiffre entre 0 et 9
    }
    return otp;
  };
  return {
    createOTPCode,
  };
}
