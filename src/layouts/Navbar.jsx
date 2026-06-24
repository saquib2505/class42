import React from 'react'
import Logo from '../assets/logo.png'
import Container from '../components/Container'
import Flex from '../components/Flex'
import Image from '../components/Image'
import ListItem from '../components/ListItem'
import Button from '../components/Button'
const Navbar = () => {
  return (
    <nav className='py-[50px]'>
        <Container>
          <Flex className="justify-between items-center">            <div>Logo</div>
          <div>
          <Image src={Logo}/>

          </div>
          <div>
            <ul className='flex gap-x-6'>
              <ListItem text="Home"/>
              <ListItem text="About"/>
              <ListItem text="Service"/>
              <ListItem text="Careers"/>
              <ListItem text="Contact"/>
            </ul>
          </div>
          <div>
            <Button text="Contact"/>
          </div>
          </Flex>
        </Container>
      </nav>
  )
}

export default Navbar