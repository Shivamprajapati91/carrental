import React from 'react'
import { assets } from '../assets/assets';
import {motion} from 'motion/react'

const Footer = () => {
     const linkSections = [
        {
            title: "Quick Links",
            links: ["Home", "Browse Cars", "List your car", "About Us"]
        },
        {
            title: "Need Help?",
            links: ["Help Center", "Terms of Service", "Privacy Policy","Insurence", "Contact Us"]
        },
        {
            title: "Follow Us",
            links: ["Instagram", "Twitter", "Facebook", "YouTube"]
        }
    ];
  return (
     <motion.div 
      initial={{opacity:0,y:30}}
              whileInView={{opacity:1, y:0}}
              transition={{duration:0.6}}
     className="px-6 md:px-16 lg:px-24 xl:px-32">
            <motion.div 
             initial={{opacity:0,y:20}}
              whileInView={{opacity:1, y:0}}
              transition={{delay:0.2,duration:0.6}}
            className="flex flex-col md:flex-row items-start justify-between gap-10 py-10 border-b border-gray-500/30 text-gray-500">
                <div>
                    <motion.div 
                                       whileHover={{scale:1.05}} 
                                    className='flex max-sm:flex-col items-start sm:items-center gap-1'>
                                        <motion.img whileHover={{scale:1.05}} src={assets.main_car} alt="logo" className='h-8' />
                                        <p className='text-2xl font-semibold'>CarRental</p>
                                    </motion.div>
                    <motion.p 
                     initial={{opacity:0}}
              whileInView={{opacity:1}}
              transition={{delay:0.4,duration:0.5}}
                    className="max-w-80 mt-3">Premimum car rental service with a wide selection of luxury
                        and everyday vehicle for all your driving needs.
                    </motion.p>
                </div>
                <motion.div 
                  initial={{opacity:0}}
              whileInView={{opacity:1}}
              transition={{delay:0.5,duration:0.5}}
                className="flex flex-wrap justify-between w-full md:w-[45%] gap-5">
                    {linkSections.map((section, index) => (
                        <motion.div 
                         initial={{opacity:0}}
              whileInView={{opacity:1}}
              transition={{delay:0.5,duration:0.5}}
                        key={index}>
                            <h3 className="font-semibold text-base text-gray-900 md:mb-5 mb-2">{section.title}</h3>
                            <ul className="text-sm space-y-1">
                                {section.links.map((link, i) => (
                                    <li key={i}>
                                        <a href="#" className="hover:underline transition">{link}</a>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>
            <motion.p 
             initial={{opacity:0}}
              whileInView={{opacity:1}}
              transition={{delay:0.5,duration:0.5}}
            className="py-4 text-center text-sm md:text-base text-gray-500/80">
                Copyright 2025 © <a href="/">CarRental</a> All Right Reserved.
            </motion.p>
        </motion.div>
  )
}

export default Footer
