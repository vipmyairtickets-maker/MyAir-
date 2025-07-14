import { useState } from "react";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Separator } from "@/shared/ui/separator";
import {
  ArrowLeft,
  Bed,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
  Share2,
  Star,
  Users,
  Wifi,
  Car,
  Coffee,
  Dumbbell,
  Waves,
  UtensilsCrossed,
  Shield,
} from "lucide-react";
import { useNavigate, useParams } from "react-router";
import { useGetHotelPricingQuery } from "@/features/hotel-search/hotel-search.api";
import Spiner from "@/shared/components/spiner";
import { HotelPaymentMock } from "@/features/hotel-booking/components/hotel.payment.mock";

const HotelDetails = () => {
  const navigate = useNavigate();
  const { offerId } = useParams<{ offerId: string }>();
  const [openPayment, setOpenPayment] = useState(false);

  if (!offerId) {
    navigate("/not-found");
    return null;
  }

  const { data, isFetching } = useGetHotelPricingQuery({ offerId });

  if (isFetching) {
    return <Spiner message="Loading details..." />;
  }

  if (!data) return null;

  const primaryOffer = data.offers[0];

  const getAmenityIcon = (amenity: string) => {
    const a = amenity.toLowerCase();
    if (a.includes("wifi") || a.includes("internet"))
      return <Wifi className="w-4 h-4" />;
    if (a.includes("parking") || a.includes("garage"))
      return <Car className="w-4 h-4" />;
    if (a.includes("breakfast") || a.includes("restaurant"))
      return <Coffee className="w-4 h-4" />;
    if (a.includes("gym") || a.includes("fitness"))
      return <Dumbbell className="w-4 h-4" />;
    if (a.includes("pool") || a.includes("spa"))
      return <Waves className="w-4 h-4" />;
    if (a.includes("dining") || a.includes("bar"))
      return <UtensilsCrossed className="w-4 h-4" />;
    return <Shield className="w-4 h-4" />;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header - Адаптивный по padding и flex-поведению */}
      <div className="sticky top-0 z-10 border-b bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Results
              </Button>
              <Separator orientation="vertical" className="h-6" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {data.name}
                </h1>
                <div className="mt-1 flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-gray-500" />
                  <span className="text-sm text-gray-600">{data.cityCode}</span>
                  {data.googleRating && (
                    <>
                      <Separator orientation="vertical" className="h-4" />
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-semibold">
                          {data.googleRating}
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
            <div className="hidden items-center gap-2 sm:flex">
              <Button variant="outline" size="sm">
                <Heart className="mr-2 h-4 w-4" />
                Save
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="mr-2 h-4 w-4" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Адаптивная сетка */}
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Left side */}
          <div className="space-y-6 lg:col-span-2">
            {/* Gallery */}
            <Card className="overflow-hidden">
              <div className="relative">
                <img
                  src={
                    data.googlePhoto || "/placeholder.svg?height=400&width=800"
                  }
                  alt={data.name}
                  className="h-96 w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                <Button
                  variant="secondary"
                  size="sm"
                  className="absolute left-4 top-1/2 -translate-y-1/2 transform bg-white/90 hover:bg-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  className="absolute right-4 top-1/2 -translate-y-1/2 transform bg-white/90 hover:bg-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </Card>

            {/* Room Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bed className="h-5 w-5" />
                  Room Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <h4 className="text-lg font-semibold">
                      {primaryOffer.roomType}
                    </h4>
                    <p className="text-gray-600">
                      {primaryOffer.roomDescription}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Bed className="h-4 w-4" />
                        {primaryOffer.roomBeds} {primaryOffer.roomBedType}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        {primaryOffer.guestsAdults} Adults
                      </span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Badge variant="secondary" className="text-xs">
                      {primaryOffer.roomCategory}
                    </Badge>
                    <div className="text-sm text-gray-600">
                      <p>
                        <strong>Rate Code:</strong> {primaryOffer.rateCode}
                      </p>
                      <p>
                        <strong>Rate Family:</strong>{" "}
                        {primaryOffer.rateFamilyType}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Amenities */}
            {(data.amenities?.length ?? 0) > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Hotel Amenities</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                    {data.amenities?.map((a, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm">
                        {getAmenityIcon(a)}
                        <span>{a}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Sidebar - На мобильных будет ниже основного контента, на больших экранах - sticky */}
          <div className="space-y-6 lg:sticky lg:top-24">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Booking Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Check In
                    </span>
                    <span>
                      {new Date(primaryOffer.checkInDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Check Out
                    </span>
                    <span>
                      {new Date(primaryOffer.checkOutDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      Guests
                    </span>
                    <span>{primaryOffer.guestsAdults} Adults</span>
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Base Price</span>
                    <span>
                      {/* Предполагаем, что priceCurrency и priceBase приходят как есть */}
                      {primaryOffer.priceCurrency} {primaryOffer.priceBase}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Taxes & Fees</span>
                    <span>Included</span>
                  </div>
                  <div className="border-t pt-2 flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-primary">
                      {/* Отображаем валюту и общую цену, как они приходят */}
                      {primaryOffer.priceCurrency} {primaryOffer.priceTotal}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <Button className="w-full" size="lg">
                    Book Now
                  </Button>
                  <Button
                    className="w-full bg-black text-white hover:bg-gray-900"
                    size="lg"
                    onClick={() => setOpenPayment(true)}
                  >
                    Pay Now
                  </Button>
                </div>

                <p className="mt-2 text-center text-xs text-gray-500">
                  Free cancellation until{" "}
                  {primaryOffer.policiesCancellations[0]?.deadline}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      {openPayment && primaryOffer && (
        <HotelPaymentMock
          isOpen={openPayment}
          onClose={() => setOpenPayment(false)}
          amount={parseFloat(primaryOffer.priceTotal)} // Преобразуем в число
          currency={primaryOffer.priceCurrency} // Передаем валюту из API (должна быть USD)
          hotelDescription={data.name}
          bookingDetails={`Room: ${primaryOffer.roomType}, ${new Date(primaryOffer.checkInDate).toLocaleDateString()} - ${new Date(primaryOffer.checkOutDate).toLocaleDateString()}`}
        />
      )}
    </div>
  );
};

export default HotelDetails;