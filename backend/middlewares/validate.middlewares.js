export const validate = (schema) => (req, res, next) => {
    const { error, value } = schema.validate(req.body);
    if (error) {
        return res.status(400).json({
            success: false,
            message: error.details[0].message,
            error: "VALIDATION_ERROR"
        });
    }

    req.body = value;
    next();
};