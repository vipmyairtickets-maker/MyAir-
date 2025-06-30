import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { FlightSeatMap } from '../types/flight.types';
import { fetchSeatMap } from '../api/flightApi';

const SeatSelectionPage = () => {
  const { flightId } = useParams();
  const [seatMap, setSeatMap] = useState<FlightSeatMap | null>(null);
  const [selectedSeat, setSelectedSeat] = useState<string | null>(null);
  const [isReserving, setIsReserving] = useState(false);

  useEffect(() => {
    const loadSeatMap = async () => {
      try {
        const data = await fetchSeatMap(flightId!);
        setSeatMap(data);
      } catch (error) {
        console.error('Failed to load seat map', error);
      }
    };
    
    loadSeatMap();
  }, [flightId]);

  const handleSeatSelect = (seatNumber: string) => {
    setSelectedSeat(seatNumber);
  };

  const handleReserve = async () => {
    if (!selectedSeat) return;
    
    setIsReserving(true);
    try {
      await reserveSeat(flightId!, selectedSeat);
    } catch (error) {
      console.error('Reservation failed', error);
    } finally {
      setIsReserving(false);
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">Select Your Seat</h1>
      
      {seatMap ? (
        <div className="grid grid-cols-4 gap-4">
          {seatMap.seats.map(seat => (
            <div 
              key={seat.number}
              className={`p-4 border rounded-lg cursor-pointer 
                ${seat.available ? 'bg-green-100 hover:bg-green-200' : 'bg-gray-200'} 
                ${selectedSeat === seat.number ? 'ring-2 ring-blue-500' : ''}`}
              onClick={() => seat.available && handleSeatSelect(seat.number)}
            >
              <div>Seat: {seat.number}</div>
              <div>Class: {seat.class}</div>
              {seat.price && <div>Price: ${seat.price}</div>}
            </div>
          ))}
        </div>
      ) : (
        <div>Loading seat map...</div>
      )}
      
      <button 
        className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-lg disabled:bg-gray-400"
        disabled={!selectedSeat || isReserving}
        onClick={handleReserve}
      >
        {isReserving ? 'Reserving...' : 'Reserve Seat (15 min hold)'}
      </button>
    </div>
  );
};

export default SeatSelectionPage;