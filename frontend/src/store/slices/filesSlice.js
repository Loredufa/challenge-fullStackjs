import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { fetchFilesData, fetchFilesList } from '../../services/api'

// Thunk: carga todos los archivos o filtra por fileName
export const loadFilesData = createAsyncThunk(
  'files/loadData',
  async (fileName = null, { rejectWithValue }) => {
    try {
      return await fetchFilesData(fileName)
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

// Thunk: carga la lista de archivos disponibles para el filtro
export const loadFilesList = createAsyncThunk(
  'files/loadList',
  async (_, { rejectWithValue }) => {
    try {
      const data = await fetchFilesList()
      return data.files
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

const filesSlice = createSlice({
  name: 'files',
  initialState: {
    data: [],
    filesList: [],
    selectedFile: null,
    loading: false,
    error: null
  },
  reducers: {
    setSelectedFile: (state, action) => {
      state.selectedFile = action.payload
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadFilesData.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(loadFilesData.fulfilled, (state, action) => {
        state.loading = false
        state.data = action.payload
      })
      .addCase(loadFilesData.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(loadFilesList.fulfilled, (state, action) => {
        state.filesList = action.payload
      })
  }
})

export const { setSelectedFile } = filesSlice.actions
export default filesSlice.reducer
