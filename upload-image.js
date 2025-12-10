import cloudinary from 'cloudinary'
cloudinary.v2.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
})

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()
  try {
    const { dataUrl } = req.body
    const result = await cloudinary.v2.uploader.upload(dataUrl, {
      folder: 'mi_tienda',
      use_filename: true,
      unique_filename: false
    })
    res.json({ url: result.secure_url })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}
