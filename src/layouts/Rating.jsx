import React from 'react'
import Flex from '../components/Flex'
import Container from '../components/Container'
import RatingCard from '../components/RatingCard'
import ProfileOne from '../assets/profile1.png'
import ProfileTwo from '../assets/profile2.png'
import ProfileThree from '../assets/profile3.png'
import ProfileFour from '../assets/profile4.png'
import ProfileFive from '../assets/profile5.png'
import Image from '../components/Image'

const Rating = () => {
  return (
    <section>
        <Container >
            <Flex className='bg-[#F8F6FE] py-[86px] px-[50px] rounded-[20px]'>
                <div className="w-4/12">
                    <p className="text-2xl font-medium text-primary font-inter ">Our Success</p>
                    <h3 className="w-[387px] pt-4 text-[35px] font-semibold text-[#151515] font-inter ">West cost Brand makers-Global Edge</h3>
                </div>
                <div className="w-8/12">
                    <Flex className='justify-between'>
                    <div>
                    <RatingCard title="200+" text="Customer Satisfied"/>
                    <div className="relative">
                    <div className="absolute top-0 left-0 w-[35px] h-[35px] rounded-full bg-red-500"><Image src={ProfileOne}></Image></div>
                    <div className="absolute top-0 left-[20px] w-[35px] h-[35px] rounded-full bg-red-500"><Image src={ProfileTwo}></Image></div>
                    <div className="absolute top-0 left-[40px] w-[35px] h-[35px] rounded-full bg-red-500"><Image src={ProfileThree}></Image></div>
                    <div className="absolute top-0 left-[60px] w-[35px] h-[35px] rounded-full bg-red-500"><Image src={ProfileFour}></Image></div>
                    <div className="absolute top-0 left-[80px] w-[35px] h-[35px] rounded-full bg-red-500"><Image src={ProfileFive}></Image></div>
                    
                    </div>
                    </div>
                    <div className='relative flex flex-col'></div>
                    <RatingCard title="4.5" text="200+ Avg rating"/>
                    
                    
                    <div className='relative flex flex-col'>
                    <RatingCard title="351+" text="Project Delivered"/>
                    <p>See Works</p>
                    </div>
                    </Flex>    
                    
                </div>
            </Flex>
        </Container>
    </section>
  )
}

export default Rating