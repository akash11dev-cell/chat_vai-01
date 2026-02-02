import Link from 'next/link';
import React from 'react';


const Navber = () => {
    return (
                <div className='my-20 mx-30'>
                 <Link href={'/'}>home</Link>
                 <Link href={'/users'}>users</Link>
                </div>
    );
};

export default Navber;