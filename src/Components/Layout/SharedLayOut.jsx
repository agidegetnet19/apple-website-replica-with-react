import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../Header'
import Footer from '../Footer'

function SharedLayOut() {
    return (
        <>
            <Header />
            <Outlet />
            <Footer />
        </>
    )
}

export default SharedLayOut