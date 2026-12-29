import axios from 'axios'

// Có thể thay bằng URL mock API khác (ví dụ my-json-server hoặc mockapi.io) qua biến môi trường VITE_API_URL
export const CONTACTS_API_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:3001/contacts'

export const UPLOAD_IMAGE_URL = 'https://v2.convertapi.com/upload'

export const getContacts = () => axios.get(CONTACTS_API_URL)

export const getContactById = (id) => axios.get(`${CONTACTS_API_URL}/${id}`)

export const createContact = (contact) => axios.post(CONTACTS_API_URL, contact)

export const updateContact = (id, contact) =>
  axios.put(`${CONTACTS_API_URL}/${id}`, contact)

export const deleteContact = (id) => axios.delete(`${CONTACTS_API_URL}/${id}`)

const readFileAsDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = () => reject(new Error('Không thể đọc file ảnh'))
    reader.readAsDataURL(file)
  })

export const uploadImage = async (file) => {
  const fd = new FormData()
  fd.append('file', file)

  try {
    const res = await axios.post(UPLOAD_IMAGE_URL, fd)
    if (res.data?.Url) {
      return { url: res.data.Url, isFallback: false }
    }
    throw new Error('Response không chứa trường Url')
  } catch (err) {
    console.warn(
      'Upload tới convertapi.com không thành công, chuyển sang hiển thị ảnh local:',
      err,
    )
    const localUrl = await readFileAsDataUrl(file)
    return { url: localUrl, isFallback: true }
  }
}
