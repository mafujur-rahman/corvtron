import React from 'react'
import Applicatoins from './Applicatoins/Applicatoins'
import RevealText from './utilities/RevealText'

export default function ReadyApplications() {
  return (
    <section className='section__top' id="template">
      <div className='section__header'>
        <h2 className='heading_two  '>
          <RevealText as='span'>
            Ready-made applications templates
          </RevealText>
        </h2>
        <p className='heading__para'>
          Why start from scratch? Swipe, select, and set your robot in motion
          with modular apps.
        </p>
      </div>

      <div className='max-w-7xl mx-auto mt-20 '>
        <Applicatoins />
      </div>
    </section>
  )
}
