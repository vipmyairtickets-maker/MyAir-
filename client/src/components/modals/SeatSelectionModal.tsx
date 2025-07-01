

import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useGetSeatMapQuery } from "@/app/api/flightApi";

interface SeatSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  flightId: string;
  segmentId?: string;
  onSelectSeat: (seatNumber: string) => void;
  selectedSeat: string | null;
}

export const SeatSelectionModal: React.FC<SeatSelectionModalProps> = ({
  isOpen,
  onClose,
  flightId,
  segmentId,
  onSelectSeat,
  selectedSeat,
}) => {
  const { data: seatMapData, error, isLoading, isError } = useGetSeatMapQuery(
    { flightId: flightId, segmentId: segmentId },
    { skip: !isOpen || !flightId }
  );

  React.useEffect(() => {
    console.log("SeatSelectionModal - isLoading:", isLoading);
    console.log("SeatSelectionModal - isError:", isError);
    console.log("SeatSelectionModal - error object:", error);
    if (isError) {
      console.error("SeatSelectionModal - Error details:", (error as any)?.data?.message || "Unknown error");
    }
    console.log("SeatSelectionModal - seatMapData:", seatMapData);
  }, [isLoading, isError, error, seatMapData]);

  const handleSeatClick = (seatNumber: string) => {
    onSelectSeat(seatNumber);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Seat Map for Flight {flightId}</DialogTitle>
          <DialogDescription>
            Select your preferred seat.
          </DialogDescription>
        </DialogHeader>

        {isLoading && (
          <div className="flex justify-center items-center h-40">
            <p className="text-gray-600">Loading seat map...</p>
          </div>
        )}

        {isError && (
          <div className="text-center text-red-600 p-4 bg-red-50 rounded-lg border border-red-200">
            <p className="font-semibold mb-2">Error loading seat map!</p>
            <p>{(error as any)?.data?.message || "Failed to load seat map. Please try another flight."}</p>
            <p className="text-sm mt-2 text-red-500">
              (Seat map might not be available for this flight in Amadeus API.)
            </p>
          </div>
        )}

        {seatMapData && !isLoading && !isError && (
          <div>
            {seatMapData.decks && seatMapData.decks.length > 0 ? (
              seatMapData.decks.map((deck: any, deckIndex: number) => (
                <div key={deckIndex} className="mb-6 p-4 border rounded-lg bg-gray-50">
                  <h3 className="font-semibold text-lg text-gray-800 mb-3">
                    Deck: {deck.deckType || `No.${deckIndex + 1}`}
                  </h3>
                  {deck.seats && deck.seats.length > 0 ? (
                    <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-2">
                      {deck.seats.map((seat: any, seatIdx: number) => {
                        const seatPrice = seat.travelerPricing?.[0]?.fareDetailsBySegment?.[0]?.seat?.amount;
                        const seatCurrency = seat.travelerPricing?.[0]?.fareDetailsBySegment?.[0]?.seat?.currency;
                        const isChargeable = seat.travelerPricing?.[0]?.fareDetailsBySegment?.[0]?.seat?.isChargeable;
                        const isSelected = selectedSeat === seat.number;

                        let bgColor = 'bg-gray-200';
                        let textColor = 'text-gray-600';
                        let borderColor = 'border-gray-300';
                        let cursor = 'cursor-not-allowed';

                        if (isChargeable === false) {
                          bgColor = isSelected ? 'bg-green-500' : 'bg-green-100';
                          textColor = isSelected ? 'text-white' : 'text-green-800';
                          borderColor = isSelected ? 'border-green-600' : 'border-green-300';
                          cursor = 'cursor-pointer';
                        } else if (isChargeable === true && seatPrice > 0) {
                          bgColor = isSelected ? 'bg-yellow-500' : 'bg-yellow-100';
                          textColor = isSelected ? 'text-white' : 'text-yellow-800';
                          borderColor = isSelected ? 'border-yellow-600' : 'border-yellow-300';
                          cursor = 'cursor-pointer';
                        } else if (isChargeable === true && seatPrice === 0) {
                          bgColor = isSelected ? 'bg-blue-500' : 'bg-blue-100';
                          textColor = isSelected ? 'text-white' : 'text-blue-800';
                          borderColor = isSelected ? 'border-blue-600' : 'border-blue-300';
                          cursor = 'cursor-pointer';
                        }

                        return (
                          <div
                            key={seatIdx}
                            className={`p-2 rounded-md text-sm text-center font-medium ${bgColor} ${textColor} ${borderColor} border ${cursor} transition-colors duration-200 hover:shadow-md`}
                            onClick={() => {
                              if (cursor === 'cursor-pointer') {
                                handleSeatClick(seat.number);
                              }
                            }}
                          >
                            {seat.number}
                            {seatPrice !== undefined && (
                              <div className="text-xs mt-1">
                                {seatPrice === 0 && !isChargeable ? "Free" : `${seatPrice} ${seatCurrency || ''}`}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-gray-500">No seats found for this deck.</p>
                  )}
                </div>
              ))
            ) : (
              <p className="text-gray-500 p-4">Seat map for this flight does not contain deck or seat data.</p>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
