import React from 'react';

const UserD = ({ u }) => {
  const { name, city, email,age } = u;
    return <div className='border mb-5 rounded-2xl p-4 text-center'>
        <h4>{name}</h4>
        <div className="flex gap-3 justify-center items-center my-5 text-center">
            <h4 className='text-center'>Age:{age}</h4>
            <p className='text-center'>City:{city}</p> 

        </div>
        <p>Email:{email}</p>
        
  </div>;
};

export default UserD;