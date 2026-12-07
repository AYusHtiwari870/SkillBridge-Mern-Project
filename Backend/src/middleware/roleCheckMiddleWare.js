const roleCheckMiddleWare = (checkRole) => {
  return (req, res, next) => {
    const { role } = req.user;
    if (role != checkRole) {
      return res.status(400).send({
        success: false,
        message: "unauthorized",
      });
    }
    next();
  };
};
export default roleCheckMiddleWare;
