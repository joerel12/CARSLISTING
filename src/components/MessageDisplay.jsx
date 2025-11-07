import React from 'react';

const MessageDisplay = ({message, visible}) => {
    return (
      <div className="mt-4">
       {visible ? (
        <p className='text-green-600 font-semibold'>{message}</p>
       ) : (
        <p className='text-gray-400 italic'>Message is hidden</p>
       )}
      </div>
    );
};
export default MessageDisplay;