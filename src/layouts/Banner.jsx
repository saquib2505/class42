import Container from '../components/Container'
import React from 'react'
import Flex from '../components/Flex'
import Image from '../components/Image'
import BannerImage from '../assets/banner-image.png' 
import Button from '../components/Button'

const Banner = () => {
  return (
    <section className="pt-8 pb-[150px]">
        <Container>
            <Flex className='items-center'>
                <div className="w-1/2">
                    <h1 className="text-[75px] leading-[120%] text-black font-inter font-bold">We Help brands with high quality services</h1>
                    <p className="w-[604px] pt-5 pb-8 leading-7 text-base text-[#737373] font-inter font-normal">There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, by injected humour, or randomised words which don't look.</p>
                    <Button text="Get Started"/>
                </div>
                <div className="w-1/2">
                <Image src={BannerImage}/>
                </div>
            </Flex>
        </Container>
    </section>
  )
}

export default Banner