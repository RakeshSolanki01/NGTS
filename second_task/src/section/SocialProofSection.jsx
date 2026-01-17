import React from 'react'
import StatCard from '../components/StatCard'
import LogoMarquee from '../pages/LogoMarquee'

function SocialProofSection() {
  return (
    <section className='py-20 bg-[rgb(98,98,98)] '>
    <div className='max-w-9xl mx-auto px-6'>
    <div className='grid md:grid-cols-2 gap-16   items-center mb-12'>
    <h1 className=' text-4xl font-medium  '>Trusted by 25,000 happy customers are using studio</h1>

    
    
      <div className="flex flex-col md:flex-row gap-20">

            <StatCard
              value="200+"
              label="Creative team to care for projects"
            />

            <StatCard
              value="4.9"
              extra="★★★★★"
              label="3,595 Rating"
            />
          </div>
    </div>
      <LogoMarquee />
    </div>
    </section>
  )
}

export default SocialProofSection