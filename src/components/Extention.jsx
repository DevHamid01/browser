import React, { useState } from 'react'
import extentionData from '../data/extensions.json'
import Card from './Card'

const Extention = () => {
  const [extensions, setExtensions] = useState(extentionData)
  const [filter, setFilter] = useState('all')

  const filteredList = extensions.filter(extension => {
    if (filter === 'active') return extension.isActive
    if (filter === 'inactive') return !extension.isActive
    return true
  })
  const handleRemove = () => {
    const newExtension = extensions.filter( extension => extension.id !== id)
    setExtensions(newExtension)
  }

  return (
    <div>
      <div className='flex justify-between items-center p-2 mx-25'>
        <h1>Extension List</h1>
        <div className='flex gap-4'>
          <button onClick={() => setFilter('all')}>All</button>
          <button onClick={() => setFilter('active')}>Active</button>
          <button onClick={() => setFilter('inactive')}>Inactive</button>
        </div>
      </div>

      <div className='card-grid mx-25'>
        {filteredList.map((extension, index) => (
          <Card
            key={index}
            id={extension.id}
            name={extension.name}
            logo={extension.logo}
            description={extension.description}
            isActive={extension.isActive}
            handleRemove = {handleRemove}
          />
        ))}
      </div>
    </div>
  )
}

export default Extention
