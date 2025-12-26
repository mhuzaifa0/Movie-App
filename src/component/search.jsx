import React from 'react'

const Search = (props) => {
  const {searchTerm, setSearchTerm} = props
  // we cannot the update/mutate the props and props can not be changed by the child component they are read only
  return (
    <div className='search'>
      <div>
        <img src="../search.svg" alt="" />
        <input type="text" 
        placeholder='Search through thousands of movies' 
        value={searchTerm}
        onChange={(e)=> setSearchTerm(e.target.value)}
        />
      </div>
    </div>
  )
}

export default Search