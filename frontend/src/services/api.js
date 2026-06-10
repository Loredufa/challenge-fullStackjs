export const fetchFilesData = async (fileName = null) => {
  const url = fileName
    ? `/files/data?fileName=${encodeURIComponent(fileName)}`
    : '/files/data'
  const response = await fetch(url)
  if (!response.ok) throw new Error(`API error: ${response.status}`)
  return response.json()
}

export const fetchFilesList = async () => {
  const response = await fetch('/files/list')
  if (!response.ok) throw new Error(`API error: ${response.status}`)
  return response.json()
}
