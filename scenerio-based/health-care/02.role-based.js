/*
QUESTION:

In a hospital management application, different users have
different responsibilities.

Doctors can view and update patient medical records.
Receptionists can only view basic patient information and
manage appointments.

A receptionist discovers the medical history API and tries
to access it directly using Postman.

How would you prevent unauthorized access?

INTERVIEW ANSWER:

I would implement Role-Based Access Control (RBAC) on the
backend. Authentication verifies the user's identity, while
authorization middleware checks whether their role has
permission to access the requested resource.
*/

const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: 'Access denied',
      });
    }

    next();
  };
};

// Assume authentication middleware populates req.user.

app.get(
  '/api/patient/:id/medical-history',
  authenticateToken,
  authorize('doctor'),
  getMedicalHistory
);
