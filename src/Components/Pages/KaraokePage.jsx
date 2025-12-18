import '/src/App.css'
import {Navbar, NavKaraoke, ScrollSpy, Collapse, Archived, Unarchived, Collab, Modal, Offcanvas} from '/src/Components'

function App() {
  return (
    <>
      <Navbar>
        <NavKaraoke />
      </Navbar>
      <Modal />
      <Offcanvas />
      <Collapse />
      <ScrollSpy>
        <Archived />
        <Unarchived />
        <Collab />
      </ScrollSpy>
    </>
  )
}

export default App
