import 'bootstrap/dist/css/bootstrap.min.css'
import { Container, Navbar } from 'react-bootstrap'
import FilesTable from './components/FilesTable'

const App = () => {
  return (
    <div>
      <Navbar bg="danger" variant="dark">
        <Container>
          <Navbar.Brand>React Test App</Navbar.Brand>
        </Container>
      </Navbar>
      <Container className="mt-4">
        <FilesTable />
      </Container>
    </div>
  )
}

export default App