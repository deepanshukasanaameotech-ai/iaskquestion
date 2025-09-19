import react, { useEffect, useState } from 'react';
import './Skeleton.css';

import React from 'react'

export default function FirstLoader() {

    const [Show,setShow] = useState(true);

    const load = useEffect(() => {
        const timer =  setTimeout(() => {
            setShow(false)
        }, 3000)
        return () => clearTimeout(timer);
    }, [])

    function Skeleton() {
        return (
            <div className="skeleton-card">
                <div className="skeleton avatar"></div>
                <div className="skeleton line"></div>
                <div className="skeleton line short"></div>
            </div>
        );
    }

    return (
        <>
            {Show &&
                <Skeleton />
            }

        </>
    )
}


