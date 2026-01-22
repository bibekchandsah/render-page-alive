export default async function handler(req, res) {
  try {
    const response = await fetch("https://merodocument.onrender.com");

    res.status(200).json({
      success: true,
      status: response.status,
      time: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
}
