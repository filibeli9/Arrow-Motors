import AboutBanner from '@/components/aboutpage/banner'
import VisionMission from '@/components/aboutpage/vision-mission'
import React from 'react'
import { Container } from 'react-bootstrap'

const AboutPage = () => {
  return (
    <Container fluid className='px-0'>
   <AboutBanner/>
            <VisionMission/>
      </Container>
  )
}

export default AboutPage
