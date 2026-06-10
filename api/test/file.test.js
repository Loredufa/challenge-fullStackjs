const { expect } = require('chai')
const { parseCSV, isValidLine } = require('../src/services/file.services')

describe('isValidLine', () => {
  it('debe retornar true para una línea válida', () => {
    const parts = ['test1.csv', 'RgTya', '64075909', '70ad29aacf0b690b0467fe2b2767f765']
    expect(isValidLine(parts)).to.be.true
  })

  it('debe retornar false si faltan columnas', () => {
    const parts = ['test1.csv', 'RgTya']
    expect(isValidLine(parts)).to.be.false
  })

  it('debe retornar false si number no es numérico', () => {
    const parts = ['test1.csv', 'RgTya', 'noEsNumero', '70ad29aacf0b690b0467fe2b2767f765']
    expect(isValidLine(parts)).to.be.false
  })

  it('debe retornar false si hex no tiene 32 caracteres', () => {
    const parts = ['test1.csv', 'RgTya', '64075909', 'abc123']
    expect(isValidLine(parts)).to.be.false
  })

  it('debe retornar false si hex tiene caracteres no hexadecimales', () => {
    const parts = ['test1.csv', 'RgTya', '64075909', 'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz']
    expect(isValidLine(parts)).to.be.false
  })

  it('debe retornar false si text está vacío', () => {
    const parts = ['test1.csv', '', '64075909', '70ad29aacf0b690b0467fe2b2767f765']
    expect(isValidLine(parts)).to.be.false
  })

  it('debe aceptar hex con letras mayúsculas', () => {
    const parts = ['test1.csv', 'RgTya', '64075909', '70AD29AACF0B690B0467FE2B2767F765']
    expect(isValidLine(parts)).to.be.true
  })
})

describe('parseCSV', () => {
  it('debe retornar lines vacío para archivo solo con header', () => {
    const raw = 'file,text,number,hex'
    const result = parseCSV('test1.csv', raw)
    expect(result.file).to.equal('test1.csv')
    expect(result.lines).to.be.an('array').that.is.empty
  })

  it('debe parsear correctamente líneas válidas', () => {
    const raw = [
      'file,text,number,hex',
      'test2.csv,RgTya,64075909,70ad29aacf0b690b0467fe2b2767f765',
      'test2.csv,AtjW,6,d33a8ca5d36d3106219f66f939774cf5'
    ].join('\n')

    const result = parseCSV('test2.csv', raw)
    expect(result.lines).to.have.length(2)
    expect(result.lines[0]).to.deep.equal({
      text: 'RgTya',
      number: 64075909,
      hex: '70ad29aacf0b690b0467fe2b2767f765'
    })
  })

  it('debe descartar líneas inválidas y conservar las válidas', () => {
    const raw = [
      'file,text,number,hex',
      'test2.csv,dIKbG',                                                          // línea corrupta
      'test2.csv,bhZvPW,815095,267db0d36b7c8ef1cacf37f281757755'                  // válida
    ].join('\n')

    const result = parseCSV('test2.csv', raw)
    expect(result.lines).to.have.length(1)
    expect(result.lines[0].text).to.equal('bhZvPW')
  })

  it('debe ignorar líneas completamente vacías', () => {
    const raw = [
      'file,text,number,hex',
      '',
      'test3.csv,waTAM,79119470,9bb7b2695baaaf7a2c42fa072cd3c4a7',
      ''
    ].join('\n')

    const result = parseCSV('test3.csv', raw)
    expect(result.lines).to.have.length(1)
  })

  it('debe convertir number a entero', () => {
    const raw = [
      'file,text,number,hex',
      'test3.csv,waTAM,79119470,9bb7b2695baaaf7a2c42fa072cd3c4a7'
    ].join('\n')

    const result = parseCSV('test3.csv', raw)
    expect(result.lines[0].number).to.be.a('number')
    expect(result.lines[0].number).to.equal(79119470)
  })
})