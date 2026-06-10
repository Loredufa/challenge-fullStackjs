import filesReducer, { loadFilesData, loadFilesList, setSelectedFile } from '../src/store/slices/filesSlice'

const initialState = {
  data: [],
  filesList: [],
  selectedFile: null,
  loading: false,
  error: null
}

describe('filesSlice reducer', () => {
  it('debe retornar el estado inicial', () => {
    expect(filesReducer(undefined, { type: '@@INIT' })).toEqual(initialState)
  })

  it('debe setear selectedFile correctamente', () => {
    const state = filesReducer(initialState, setSelectedFile('test1.csv'))
    expect(state.selectedFile).toBe('test1.csv')
  })

  it('debe setear selectedFile a null', () => {
    const state = filesReducer({ ...initialState, selectedFile: 'test1.csv' }, setSelectedFile(null))
    expect(state.selectedFile).toBeNull()
  })

  it('debe setear loading en true cuando loadFilesData está pendiente', () => {
    const state = filesReducer(initialState, { type: loadFilesData.pending.type })
    expect(state.loading).toBe(true)
    expect(state.error).toBeNull()
  })

  it('debe guardar data cuando loadFilesData se resuelve', () => {
    const mockData = [{ file: 'test1.csv', lines: [{ text: 'abc', number: 123, hex: 'aabbcc' }] }]
    const state = filesReducer(initialState, { type: loadFilesData.fulfilled.type, payload: mockData })
    expect(state.loading).toBe(false)
    expect(state.data).toEqual(mockData)
  })

  it('debe guardar el error cuando loadFilesData falla', () => {
    const state = filesReducer(initialState, { type: loadFilesData.rejected.type, payload: 'Network error' })
    expect(state.loading).toBe(false)
    expect(state.error).toBe('Network error')
  })

  it('debe guardar filesList cuando loadFilesList se resuelve', () => {
    const mockList = ['test1.csv', 'test2.csv']
    const state = filesReducer(initialState, { type: loadFilesList.fulfilled.type, payload: mockList })
    expect(state.filesList).toEqual(mockList)
  })
})
