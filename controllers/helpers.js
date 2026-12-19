// turns Mongoose errors into the right status code
export function handleError(err, res) {
    if (err.name === "ValidationError") {
    const errors =
    Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ message:
    "Validation failed", errors });
    }
    if (err.name === "CastError") {
    return res.status(400).json({ message: `Invalid
    value for ${err.path}` });
    }
    if (err.code === 11000) {
    return res.status(400).json({ message: "This name already exists" });
    }
    console.error(err);
    return res.status(500).json({ message: "Server error" });
    }
    