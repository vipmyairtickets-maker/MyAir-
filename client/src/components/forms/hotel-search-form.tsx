import { useState } from "react";
import { Card, CardContent } from "../ui/card";
import { Label } from "@/components/ui/label";
import { Bed, CalendarDays, Minus, Plus, Users } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Separator } from "@/components/ui/separator";
import { default as SearchButton } from "@/components/button";
import { HotelSearhBox } from "../hotel-search-box";
import { useNavigate } from "react-router";

interface RoomConfig {
  adults: number;
  children: number;
  childrenAges: number[];
}

type HotelSearchForm = {
  keyword: { keyword: string; iataCode: string } | null;
  checkInDate: string;
  checkOutDate: string;
  roomQuantity: RoomConfig[];
  radius: number;
};

export const HotelSearchForm = () => {
  const [data, setData] = useState<HotelSearchForm>({
    keyword: null,
    checkInDate: new Date().toISOString().split("T")[0],
    checkOutDate: new Date(Date.now() + 86400000).toISOString().split("T")[0],
    roomQuantity: [{ adults: 2, children: 0, childrenAges: [] }],
    radius: 5,
  });

  const navigate = useNavigate();

  const [rooms, setRooms] = useState<RoomConfig[]>([
    { adults: 2, children: 0, childrenAges: [] },
  ]);
  const [isGuestPopoverOpen, setIsGuestPopoverOpen] = useState(false);

  const updateRoomCount = (
    roomIndex: number,
    type: "adults" | "children",
    increment: boolean
  ) => {
    setRooms((prev) => {
      const newRooms = [...prev];
      const room = newRooms[roomIndex];

      if (type === "adults") {
        const newCount = increment
          ? room.adults + 1
          : Math.max(1, room.adults - 1);
        if (newCount <= 8) {
          room.adults = newCount;
        }
      } else if (type === "children") {
        const newCount = increment
          ? room.children + 1
          : Math.max(0, room.children - 1);
        if (newCount <= 6) {
          room.children = newCount;
          if (newCount > room.childrenAges.length) {
            room.childrenAges.push(5);
          } else if (newCount < room.childrenAges.length) {
            room.childrenAges = room.childrenAges.slice(0, newCount);
          }
        }
      }

      return newRooms;
    });
  };

  const updateChildAge = (
    roomIndex: number,
    childIndex: number,
    age: number
  ) => {
    setRooms((prev) => {
      const newRooms = [...prev];
      newRooms[roomIndex].childrenAges[childIndex] = age;
      return newRooms;
    });
  };

  const addRoom = () => {
    if (rooms.length < 8) {
      setRooms((prev) => [
        ...prev,
        { adults: 2, children: 0, childrenAges: [] },
      ]);
    }
  };

  const removeRoom = (roomIndex: number) => {
    if (rooms.length > 1) {
      setRooms((prev) => prev.filter((_, index) => index !== roomIndex));
    }
  };

  const getGuestText = () => {
    const totalAdults = rooms.reduce((sum, room) => sum + room.adults, 0);
    const totalChildren = rooms.reduce((sum, room) => sum + room.children, 0);
    const roomCount = rooms.length;

    let text = `${totalAdults} guest${totalAdults > 1 ? "s" : ""}`;

    if (totalChildren > 0) {
      text += `, ${totalChildren} child${totalChildren > 1 ? "ren" : ""}`;
    }

    text += `, ${roomCount} room${roomCount > 1 ? "s" : ""}`;

    return text;
  };

  const getTotalGuests = () => {
    return rooms.reduce((sum, room) => sum + room.adults + room.children, 0);
  };

  const handleChange = <K extends keyof HotelSearchForm>(
    key: K,
    value: HotelSearchForm[K]
  ) => {
    setData((prev) => ({ ...prev, [key]: value }));
  };

  const getTotalAdults = () => {
    return rooms.reduce((sum, room) => sum + room.adults, 0);
  };

  function handleSearch() {
    if (!data.checkInDate || !data.checkOutDate || !data.keyword) return;

    const params = new URLSearchParams({
      cityCode: data.keyword.iataCode,
      checkInDate: data.checkInDate,
      checkOutDate: data.checkOutDate,
      roomQuantity: data.roomQuantity.length.toString(),
      adults: getTotalAdults().toString(),
    });

    navigate(`/hotel-results?${params.toString()}`);
  }

  return (
    <Card className=" border-0">
      <CardContent className="p-6">
        <div className="space-y-6">
          {/* Destination Input */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
            <div className="relative space-y-2">
              <Label htmlFor="destination">Destination</Label>
              <HotelSearhBox
                value={data.keyword}
                onChange={(val) => {
                  handleChange(
                    "keyword",
                    val ? { keyword: val.name, iataCode: val.iataCode } : null
                  );
                }}
              />
            </div>
            <div className="relative space-y-2">
              <Label htmlFor="radius">Raduis</Label>
              <Input
                type="number"
                defaultValue={data.radius}
                onChange={(e) => handleChange("radius", Number(e.target.value))}
              />
            </div>
          </div>

          {/* Date and Guest Inputs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="checkin">Check-in</Label>
              <div className="relative">
                <CalendarDays className="absolute left-3 top-4 h-4 w-4 text-gray-400" />
                <Input
                  id="checkin"
                  type="date"
                  className="pl-10 h-12 items-center"
                  min={new Date().toISOString().split("T")[0]}
                  defaultValue={data.checkInDate}
                  onChange={(e) => handleChange("checkInDate", e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="checkout">Check-out</Label>
              <div className="relative">
                <CalendarDays className="absolute left-3 top-4 h-4 w-4 text-gray-400" />
                <Input
                  id="checkout"
                  type="date"
                  className="pl-10 h-12 items-center"
                  min={new Date().toISOString().split("T")[0]}
                  defaultValue={data.checkOutDate}
                  onChange={(e) => handleChange("checkOutDate", e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Guests & Rooms</Label>
              <Popover
                open={isGuestPopoverOpen}
                onOpenChange={setIsGuestPopoverOpen}
              >
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full h-12 justify-start text-left font-normal"
                  >
                    <Users className="mr-2 h-4 w-4 text-gray-400" />
                    <div className="flex flex-col items-start">
                      <span className="text-sm">{getGuestText()}</span>
                    </div>
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-96 p-0" align="start">
                  <div className="p-4 space-y-4 max-h-96 overflow-y-auto">
                    {rooms.map((room, roomIndex) => (
                      <div
                        key={roomIndex}
                        className="border rounded-lg p-4 space-y-4"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Bed className="h-4 w-4 text-blue-600" />
                            <h4 className="font-medium">
                              Room {roomIndex + 1}
                            </h4>
                          </div>
                          {rooms.length > 1 && (
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() => removeRoom(roomIndex)}
                              className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            >
                              Remove
                            </Button>
                          )}
                        </div>

                        {/* Adults */}
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Adults</p>
                            <p className="text-sm text-gray-500">18+ years</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              className="h-8 w-8 p-0"
                              onClick={() =>
                                updateRoomCount(roomIndex, "adults", false)
                              }
                              disabled={room.adults <= 1}
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <span className="w-8 text-center font-medium">
                              {room.adults}
                            </span>
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              className="h-8 w-8 p-0"
                              onClick={() =>
                                updateRoomCount(roomIndex, "adults", true)
                              }
                              disabled={room.adults >= 8}
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>

                        {/* Children */}
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Children</p>
                            <p className="text-sm text-gray-500">0-17 years</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              className="h-8 w-8 p-0"
                              onClick={() =>
                                updateRoomCount(roomIndex, "children", false)
                              }
                              disabled={room.children <= 0}
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <span className="w-8 text-center font-medium">
                              {room.children}
                            </span>
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              className="h-8 w-8 p-0"
                              onClick={() =>
                                updateRoomCount(roomIndex, "children", true)
                              }
                              disabled={room.children >= 6}
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>

                        {/* Children Ages */}
                        {room.children > 0 && (
                          <div className="space-y-2">
                            <p className="text-sm font-medium text-gray-700">
                              Children's ages
                            </p>
                            <div className="grid grid-cols-3 gap-2">
                              {room.childrenAges.map((age, childIndex) => (
                                <select
                                  key={childIndex}
                                  value={age}
                                  onChange={(e) =>
                                    updateChildAge(
                                      roomIndex,
                                      childIndex,
                                      Number.parseInt(e.target.value)
                                    )
                                  }
                                  className="border border-gray-300 rounded px-2 py-1 text-sm"
                                >
                                  {Array.from({ length: 18 }, (_, i) => (
                                    <option key={i} value={i}>
                                      {i} year{i !== 1 ? "s" : ""} old
                                    </option>
                                  ))}
                                </select>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}

                    {/* Add Room Button */}
                    {rooms.length < 8 && (
                      <Button
                        type="button"
                        variant="outline"
                        className="w-full"
                        onClick={addRoom}
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add another room
                      </Button>
                    )}

                    <Separator />

                    <div className="bg-blue-50 p-3 rounded-lg">
                      <p className="text-sm text-blue-800">
                        <strong>Total:</strong> {getTotalGuests()} guest
                        {getTotalGuests() > 1 ? "s" : ""} in {rooms.length} room
                        {rooms.length > 1 ? "s" : ""}
                      </p>
                    </div>

                    <Button
                      className="w-full mt-4"
                      onClick={() => setIsGuestPopoverOpen(false)}
                    >
                      Done
                    </Button>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </div>

          {/* Search Button */}
          <SearchButton onClick={handleSearch}>Search hotels</SearchButton>

          {/* Search Summary */}
          <div className="text-center text-sm text-gray-600">
            {getGuestText()}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
