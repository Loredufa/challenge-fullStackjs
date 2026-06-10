const axios = require('axios')

const BASE_URL = 'https://echo-serv.tbxnet.com/v1/secret'
const API_KEY = 'Bearer aSuperSecretKey'

const headers = { Authorization: API_KEY }

const getFileList = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/files`, { headers })
    return response.data.files
  } catch (error) {
    console.error('Error fetching file list:', error)
    throw error
  }
}

const getFileContent = async (fileName) => {
  try {
    const response = await axios.get(`${BASE_URL}/file/${fileName}`, { headers })
    return response.data
  } catch (error) {
    console.error(`Error fetching content for file ${fileName}:`, error)
    throw error
  }
}

module.exports = {
  getFileList,
  getFileContent
}
