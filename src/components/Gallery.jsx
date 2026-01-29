import React, { useEffect, useState } from 'react';
import Touristplaces from './Touristplacesl.json'

function Gallery() {
  const [search, setSearch] = useState('');
  const [filteredPlaces, setFilteredPlaces] = useState([]);
  const handleSearch = () => {
    if (search.trim() === '') {
      setFilteredPlaces([]);
      return;
    }
    const results = Touristplaces.filter(
      (place) =>
        place.name.toLowerCase().includes(search.toLowerCase()) ||
        place.location.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredPlaces(results);
  };

  return (

    <div className="gallery">
      <div className='left_gallery'>
        <h2>Indian Tourist Places Gallery</h2>
        <input type="text" placeholder="Search by place or location" value={search} onChange={(e) => setSearch(e.target.value)} />
        <button onClick={handleSearch}>Search</button>
      </div>

      <div className="gallery1">
        {(filteredPlaces.length > 0 ? filteredPlaces : []).map((place) => (
          <div key={place.id} className="gallery-item">
            <img src={place.image} alt={place.name} width={"300px"} />
            <h3>{place.name}</h3>
            <p>Location: {place.location}</p>
            <p>{place.description}</p>
          </div>
        ))}
      </div>
    </div>

  );
}

export default Gallery;


