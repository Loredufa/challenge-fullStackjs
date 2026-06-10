import { useEffect } from 'react'
import { Alert, Form, Spinner, Table } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { loadFilesData, loadFilesList, setSelectedFile } from '../store/slices/filesSlice'

const FilesTable = () => {
  const dispatch = useDispatch()
  const { data, filesList, selectedFile, loading, error } = useSelector(state => state.files)

  // Carga inicial: lista de archivos para el filtro + todos los datos
  useEffect(() => {
    dispatch(loadFilesList())
    dispatch(loadFilesData())
  }, [dispatch])

  const handleFileFilter = (e) => {
    const value = e.target.value
    dispatch(setSelectedFile(value))
    dispatch(loadFilesData(value || null))
  }

  // Aplana todos los archivos en filas para la tabla
  const rows = data.flatMap(fileObj =>
    fileObj.lines.map(line => ({
      fileName: fileObj.file,
      ...line
    }))
  )

  return (
    <div>
      <Form.Group className="mb-3" style={{ maxWidth: 300 }}>
        <Form.Select value={selectedFile || ''} onChange={handleFileFilter}>
          <option value="">All files</option>
          {filesList.map(file => (
            <option key={file} value={file}>{file}</option>
          ))}
        </Form.Select>
      </Form.Group>

      {loading && (
        <div className="text-center my-4">
          <Spinner animation="border" variant="danger" />
        </div>
      )}

      {error && (
        <Alert variant="danger">Error loading data: {error}</Alert>
      )}

      {!loading && !error && (
        <Table striped hover responsive>
          <thead>
            <tr>
              <th>File Name</th>
              <th>Text</th>
              <th>Number</th>
              <th>Hex</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0
              ? (
                <tr>
                  <td colSpan={4} className="text-center text-muted">No data available</td>
                </tr>
                )
              : rows.map((row, index) => (
                <tr key={index}>
                  <td>{row.fileName}</td>
                  <td>{row.text}</td>
                  <td>{row.number}</td>
                  <td>{row.hex}</td>
                </tr>
              ))}
          </tbody>
        </Table>
      )}
    </div>
  )
}

export default FilesTable