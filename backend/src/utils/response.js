export const sendSuccess = (res, data = {}, message = 'Success', code = 200) =>
  res.status(code).json({ success: true, message, ...data });

export const sendError = (res, message = 'Error', code = 400) =>
  res.status(code).json({ success: false, message });


