//ONJ -> Erro()
export function errorHandler (error, request, response, next) {
  console.log(error)

const statusCode = error.statusCode || 500
const message = error.message || "internal server error"

response.status(statusCode).json({
  succes: false,
  statusCode,
  message
})
}

