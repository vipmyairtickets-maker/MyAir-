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
      {/* Header */}
      <div className="bg-white border-b shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Results
              </Button>
              <Separator orientation="vertical" className="h-6" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {data.name}
                </h1>
                <div className="flex items-center gap-2 mt-1">
                  <MapPin className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-600">{data.cityCode}</span>
                  {data.googleRating && (
                    <>
                      <Separator orientation="vertical" className="h-4" />
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold text-sm">
                          {data.googleRating}
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Heart className="w-4 h-4 mr-2" />
                Save
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left side */}
          <div className="lg:col-span-2 space-y-6">
            {/* Gallery */}
            <Card className="overflow-hidden">
              <div className="relative">
                <img
                  src={
                    data.googlePhoto || "/placeholder.svg?height=400&width=800"
                  }
                  alt={data.name}
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                <Button
                  variant="secondary"
                  size="sm"
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white"
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white"
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </Card>

            {/* Room Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bed className="w-5 h-5" />
                  Room Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-lg">
                      {primaryOffer.roomType}
                    </h4>
                    <p className="text-gray-600">
                      {primaryOffer.roomDescription}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Bed className="w-4 h-4" />
                        {primaryOffer.roomBeds} {primaryOffer.roomBedType}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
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
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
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

          {/* Right Sidebar */}
          <div className="sticky top-24 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Booking Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="flex gap-2 items-center">
                      <Calendar className="w-4 h-4" />
                      Check In
                    </span>
                    <span>
                      {new Date(primaryOffer.checkInDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="flex gap-2 items-center">
                      <Calendar className="w-4 h-4" />
                      Check Out
                    </span>
                    <span>
                      {new Date(primaryOffer.checkOutDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="flex gap-2 items-center">
                      <Users className="w-4 h-4" />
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
                      {primaryOffer.priceCurrency} {primaryOffer.priceBase}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Taxes & Fees</span>
                    <span>Included</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg pt-2 border-t">
                    <span>Total</span>
                    <span className="text-primary">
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

                <p className="text-xs text-gray-500 text-center mt-2">
                  Free cancellation until{" "}
                  {primaryOffer.policiesCancellations[0]?.deadline}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Modal */}
      <HotelPaymentMock
        open={openPayment}
        onClose={() => setOpenPayment(false)}
      />
    </div>
  );
};

export default HotelDetails;
