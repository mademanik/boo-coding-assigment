function successResponse(code, data, message = "Success") {
    return {
        responseCode: code.toString(),
        message,
        data
    }
}

function errorResponse(code, message, data = null) {
    return {
        responseCode: code.toString(),
        message,
        data
    }
}

module.exports = {successResponse, errorResponse};

