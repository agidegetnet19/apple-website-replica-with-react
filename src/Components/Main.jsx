import React from 'react'
import SectionOne from './main_sections/SectionOne'
import SectionTwo from './main_sections/SectionTwo'
import SectionThree from './main_sections/SectionThree'
import SectionFour from './main_sections/SectionFour'
import SectionFive from './main_sections/SectionFive'
import SectionSix from './main_sections/SectionSix'
import AlertSection from './main_sections/AlertSection'


function Main() {
    return (
        <>
            <AlertSection />
            <SectionOne />
            <SectionTwo />
            <SectionThree />
            <SectionFour />
            <SectionFive />
            <SectionSix />

        </>
    )
}

export default Main