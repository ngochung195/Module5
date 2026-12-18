import { useState } from 'react';
import './App.css';

const carList = [
  'Mercedes S600',
  'BMW X5',
  'Audi Q7',
  'Porsche 911',
  'Toyota Camry',
];

const colorList = ['Black', 'White', 'Red', 'Blue', 'Silver'];

function App() {
  const [selectedCar, setSelectedCar] = useState({
    car: carList[0],
    color: colorList[0],
  });

  const handleCarChange = (event) => {
    const newCar = event.target.value;
    setSelectedCar((previousState) => ({
      ...previousState,
      car: newCar,
    }));
  };

  const handleColorChange = (event) => {
    const newColor = event.target.value;
    setSelectedCar((previousState) => ({
      ...previousState,
      color: newColor,
    }));
  };

  return (
    <main className="app-container">
      <section className="card">
        <h1>Select your car</h1>

        <div className="form-group">
          <label htmlFor="car-select">Select a car</label>
          <select
            id="car-select"
            value={selectedCar.car}
            onChange={handleCarChange}
          >
            {carList.map((car) => (
              <option key={car} value={car}>
                {car}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="color-select">Select a color</label>
          <select
            id="color-select"
            value={selectedCar.color}
            onChange={handleColorChange}
          >
            {colorList.map((color) => (
              <option key={color} value={color}>
                {color}
              </option>
            ))}
          </select>
        </div>

        <p className="result">
          You selected a {selectedCar.color} - {selectedCar.car}
        </p>
      </section>
    </main>
  );
}

export default App;
