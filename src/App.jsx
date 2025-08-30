import { useRef, useState } from 'react';

import Places from './components/Places.jsx';
import { AVAILABLE_PLACES } from './data.js';
import Modal from './components/Modal.jsx';
import DeleteConfirmation from './components/DeleteConfirmation.jsx';
import logoImg from './assets/logo.png';
import { sortPlacesByDistance } from "./loc.js"
import { useEffect } from 'react';

const prevIDs = JSON.parse(localStorage.getItem("SelectedPlaces")) || [];
const defaultPlaces = prevIDs.map((id)=> AVAILABLE_PLACES.find((obj)=> obj.id===id))

function App() {
  const modal = useRef();
  const [modalIsOpen,setmodelIsOpen] = useState(false);
  const selectedPlace = useRef();
  const [avaiPlace,setavaiPlaces] = useState([]);
  const [pickedPlaces, setPickedPlaces] = useState(defaultPlaces);
  
  useEffect(() => {
    navigator.geolocation.getCurrentPosition((location) => {
    const list = sortPlacesByDistance(AVAILABLE_PLACES,location.coords.latitude,location.coords.longitude);
    setavaiPlaces(list);
  })
  },[])

  

  function handleStartRemovePlace(id) {
    setmodelIsOpen(true);
    selectedPlace.current = id;
  }

  function handleStopRemovePlace() {
    setmodelIsOpen(false)
  }

  function handleSelectPlace(id) {
    setPickedPlaces((prevPickedPlaces) => {
      if (prevPickedPlaces.some((place) => place.id === id)) {
        return prevPickedPlaces;
      }
      const place = AVAILABLE_PLACES.find((place) => place.id === id);
      return [place, ...prevPickedPlaces];
    });
    const prevIDs = JSON.parse(localStorage.getItem("SelectedPlaces")) || [];

    if (!prevIDs.includes(id)) {
      localStorage.setItem("SelectedPlaces", JSON.stringify([...prevIDs, id]));
    }
  }

  function handleRemovePlace() {
    setPickedPlaces((prevPickedPlaces) =>
      prevPickedPlaces.filter((place) => place.id !== selectedPlace.current)
    );
    setmodelIsOpen(false);
    const prevIDs = JSON.parse(localStorage.getItem("SelectedPlaces")) || [];
    localStorage.setItem("SelectedPlaces",JSON.stringify(prevIDs.filter(id=> id!==selectedPlace.current)))
  }

  return (
    <>
      <Modal modal={modalIsOpen}>
        {modalIsOpen && <DeleteConfirmation
          onCancel={handleStopRemovePlace}
          onConfirm={handleRemovePlace}
        />}
      </Modal>

      <header>
        <img src={logoImg} alt="Stylized globe" />
        <h1>PlacePicker</h1>
        <p>
          Create your personal collection of places you would like to visit or
          you have visited.
        </p>
      </header>
      <main>
        <Places
          title="I'd like to visit ..."
          fallbackText={'Select the places you would like to visit below.'}
          places={pickedPlaces}
          onSelectPlace={handleStartRemovePlace}
        />
        <Places
          title="Available Places"
          places={avaiPlace}
          fallbackText="Sorting by Distance..Please have patience;"
          onSelectPlace={handleSelectPlace}
        />
      </main>
    </>
  );
}

export default App;
