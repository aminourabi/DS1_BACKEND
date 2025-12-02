// Middleware باش يتحكم في الـ access حسب role
module.exports = function(roles = []) {
    // إذا حطيت role واحد فقط
    if (typeof roles === "string") {
        roles = [roles];
    }

    return (req, res, next) => {
        // لازم يكون req.user موجود (بعد authMiddleware)
        if (!req.user) {
            return res.status(401).json({ message: "Accès refusé" });
        }

        // نشوفو إذا role متاع المستخدم موجود في roles المسموح بهم
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ message: "Accès interdit: rôle non autorisé" });
        }

        // كل شيء تمام
        next();
    };
};
