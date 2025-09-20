export const errorHandler = (err, next) => {
    if (err.name === "ValidationError") {
        next(createError(400, Object.values(err.errors)))
    } else if (err.name === "custom") {
        next(err)
    } else {
        next(createError(400, "Something went wrong"))
    }
}

export const createError = (status, message, errName = "custom") => {
    const error = new Error(message)
    error.status = status;
    error.name = errName;
    return error
}