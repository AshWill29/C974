import React from 'react'
import HomeHeader from '../components/HomeHeader'
import Footer from '../components/Footer'

const Licenses = () => {
    return (
        <div className="bg-white text-gray-800 font-sans min-h-screen flex flex-col">
            <HomeHeader />
            <div className="flex-grow py-20 px-4 md:px-10 lg:px-20 max-w-7xl mx-auto w-full">
                <h1 className="text-4xl font-bold mb-8">Licenses</h1>
                <div className="prose max-w-none text-gray-600">
                    <p className="mb-8">
                        RideShare Pro uses open source software. The following are the licenses for the software we use.
                    </p>

                    <div className="border-b pb-8 mb-8">
                        <h3 className="text-2xl font-bold text-gray-800 mb-2">React</h3>
                        <p className="text-sm text-gray-500 mb-4">MIT License</p>
                        <p className="mb-4">Copyright (c) Meta Platforms, Inc. and affiliates.</p>
                        <p>Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files...</p>
                    </div>

                    <div className="border-b pb-8 mb-8">
                        <h3 className="text-2xl font-bold text-gray-800 mb-2">Tailwind CSS</h3>
                        <p className="text-sm text-gray-500 mb-4">MIT License</p>
                        <p className="mb-4">Copyright (c) Tailwind Labs, Inc.</p>
                        <p>Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files...</p>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    )
}

export default Licenses
