export const GetReplacedDocumentUrl = (originalUrl) => {
  if (!originalUrl) return originalUrl;
  
  try {
    const url = new URL(originalUrl);
    if (url.hostname === 'homeworkai-admin.shyamfuture.in') {
      url.hostname = 'homeworkai-api.shyamfuture.in';
      return url.toString();
    }
    return originalUrl;
  } catch (e) {
    return originalUrl; // return original if URL parsing fails
  }
};