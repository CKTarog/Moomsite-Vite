import '/src/App.css'
import {Navbar, Groups, MembersInfo, Modal, ScrollSpy, NavMembers} from '/src/Components'

function App() {

  return (
    <>
    <Navbar>
      <NavMembers />
    </Navbar>
    <ScrollSpy>
      <Modal />
      <Groups />
      <MembersInfo />
    </ScrollSpy>
    </>
  )
}

export default App
