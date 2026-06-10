const externalApi = require('../adapters/external.api')

const HEX_REGEX = /^[a-f0-9]{32}$/i

// Validación de los 4 campos requeridos con formato correcto
// Descartando lineas invalidas

const isValidLine = (parts) => {
  if (parts.length !== 4) return false

  const [, text, number, hex] = parts

  if (!text || text.trim() === '') return false
  if (isNaN(number) || number.trim() === '') return false
  if (!HEX_REGEX.test(hex.trim())) return false

  return true
}

// Parsea el contenido CSV de un archivo y devuelve solo las líneas válidas.

const parseCSV = (fileName, rawContent) => {
  const lines = rawContent.split('\n').filter(line => line.trim() !== '') // Eliminar líneas vacías

  // Ignorar la primera línea y procesar las siguientes
  const [, ...dataLines] = lines

  const validLines = dataLines.reduce((acc, line) => {
    const parts = line.split(',')

    if (!isValidLine(parts)) return acc

    const [, text, number, hex] = parts

    acc.push({
      text: text.trim(),
      number: parseInt(number.trim(), 10),
      hex: hex.trim()
    })

    return acc
  }, [])

  return {
    file: fileName,
    lines: validLines
  }
}

// Obtiene y formatea la información de todos los archivos disponibles.
// Si un archivo falla al descargarse, se omite del resultado.
// Opcional: filtra por fileName si se provee.

const getFilesData = async (fileName = null) => {
  const fileList = await externalApi.getFileList()

  const filesToProcess = fileName
    ? fileList.filter(f => f === fileName)
    : fileList

  const results = await Promise.allSettled(
    filesToProcess.map(async (file) => {
      const content = await externalApi.getFileContent(file)
      return parseCSV(file, content)
    })
  )

  return results
    .filter(result => result.status === 'fulfilled')
    .map(result => result.value)
}

module.exports = { getFilesData, parseCSV, isValidLine }
