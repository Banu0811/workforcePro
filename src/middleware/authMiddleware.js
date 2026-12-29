function authenticate(req, res, next) {
  if (!req.session.user) {
    return res.status(401).json({
      success: false,
      message: "Authentication required",
    });
  }

  next();
}

function authorize(...roles) {
  return (req, res, next) => {
    if (!req.session.user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    if (!roles.includes(req.session.user.role)) {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    next();
  };
}

module.exports = { authenticate, authorize };
