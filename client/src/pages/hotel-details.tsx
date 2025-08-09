import { useState } from "react";
import axios from "axios";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Separator } from "@/shared/ui/separator";
import {
  ArrowLeft,
  Bed,
  Calendar,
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
  Info,
  CheckCircle,
  XCircle,
  CreditCard,
  ExternalLink,
} from "lucide-react";
import { useNavigate, useParams } from "react-router";
import { useGetHotelPricingQuery } from "@/features/hotel-search/hotel-search.api";
import Spiner from "@/shared/components/spiner";

type Offer = {
  id: string;
  checkInDate: string;
  checkOutDate: string;
  rateCode: string;
  rateFamilyCode?: string;
  rateFamilyType?: string;
  commissionPercentage?: string;
  roomType?: string;
  roomCategory?: string;
  roomBeds?: number;
  roomBedType?: string;
  roomDescription?: string;
  guestsAdults?: number;
  priceCurrency: string;
  priceTotal: string;
  priceBase?: string;
  priceAverage?: string;
  priceVariations?: any[];
  taxes?: any[];
  policiesCancellations: any[];
  policiesPaymentType?: string;
  policiesRefundableCancellationRefund?: string;
  selfUrl?: string;
  guaranteeDescription?: string;
  guaranteeAcceptedCreditCards?: string[];
  guaranteeCreditCardVendors?: string[];
  lengthOfStayMin?: number;
  lengthOfStayMax?: number;
  additionalDetailsDescriptions?: string[];
  [key: string]: any;
};

type HotelWithPhotos = {
  hotelId: string;
  name: string;
  cityCode?: string;
  countryCode?: string;
  latitude?: number;
  longitude?: number;
  chainCode?: string;
  amenities?: string[];
  available?: boolean;
  googleRating?: number;
  offers: Offer[];
  photos?: string[];
};

const USD_TO_UAH = 40;
const DISCOUNT = 0.15;

const HotelDetails = () => {
  const navigate = useNavigate();
  const { offerId } = useParams<{ offerId: string }>();
  const [openPayment, setOpenPayment] = useState(false);

  const [monoLoading, setMonoLoading] = useState(false);
  const [monoUrl, setMonoUrl] = useState<string | null>(null);
  const [monoError, setMonoError] = useState<string | null>(null);

  if (!offerId) {
    navigate("/not-found");
    return null;
  }

  const { data, isFetching } = useGetHotelPricingQuery({ offerId });

  if (isFetching) {
    return <Spiner message="Loading details..." />;
  }

  if (!data) return null;

  const hotel = data as HotelWithPhotos;
  const primaryOffer = hotel.offers[0];

  const calculatePricing = () => {
    const basePrice = Number.parseFloat(primaryOffer.priceBase || "0");
    const totalPrice = Number.parseFloat(primaryOffer.priceTotal);

    let includedTaxes = 0;
    let excludedTaxes = 0;

    primaryOffer.taxes?.forEach((tax: any) => {
      if (tax.mode === "PERCENTAGE" && tax.percentage) {
        const taxAmount = (basePrice * Number.parseFloat(tax.percentage)) / 100;
        if (tax.included) {
          includedTaxes += taxAmount;
        } else {
          excludedTaxes += taxAmount;
        }
      } else if (tax.mode === "AMOUNT" && tax.amount) {
        const nights = Math.ceil(
          (new Date(primaryOffer.checkOutDate).getTime() -
            new Date(primaryOffer.checkInDate).getTime()) /
            (1000 * 60 * 60 * 24)
        );
        const taxAmount =
          tax.frequency === "PER_NIGHT"
            ? Number.parseFloat(tax.amount) * nights
            : Number.parseFloat(tax.amount);
        if (tax.included) {
          includedTaxes += taxAmount;
        } else {
          excludedTaxes += taxAmount;
        }
      }
    });

    // Сумма для расчёта скидки (всегда вся сумма к оплате)
    const subtotal = totalPrice + excludedTaxes;
    const discountAmount = subtotal * DISCOUNT;
    const totalWithDiscount = subtotal - discountAmount;

    // Конвертация в гривны (UAH)
    let totalUAH = totalWithDiscount;
    if (
      primaryOffer.priceCurrency.toUpperCase() !== "UAH" &&
      primaryOffer.priceCurrency !== "₴"
    ) {
      totalUAH = totalWithDiscount * USD_TO_UAH;
    }

    return {
      basePrice,
      includedTaxes,
      excludedTaxes,
      totalPrice,
      subtotal,
      discountAmount,
      totalWithDiscount,
      totalUAH,
    };
  };

  const pricing = calculatePricing();
  const nights = Math.ceil(
    (new Date(primaryOffer.checkOutDate).getTime() -
      new Date(primaryOffer.checkInDate).getTime()) /
      (1000 * 60 * 60 * 24)
  );

  const handleMonobankPay = async () => {
    setMonoLoading(true);
    setMonoError(null);
    setMonoUrl(null);
    try {
      const amountInKopecks = Math.round(pricing.totalUAH * 100);
      const resp = await axios.post("/api/pay/monobank-invoice", {
        amount: amountInKopecks,
        orderId: `hotel-order-${Date.now()}-${primaryOffer.id}`,
      });
      setMonoUrl(resp.data.invoiceUrl);
    } catch (err: any) {
      setMonoError(
        err?.response?.data?.error?.errText ||
        err?.response?.data?.error ||
        "Ошибка при создании ссылки Monobank"
      );
    } finally {
      setMonoLoading(false);
    }
  };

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
                  {hotel.name}
                </h1>
                <div className="flex items-center gap-2 mt-1">
                  <MapPin className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-600">
                    {hotel.cityCode}{" "}
                    {hotel.countryCode && `• ${hotel.countryCode}`}
                  </span>
                  {hotel.googleRating && (
                    <>
                      <Separator orientation="vertical" className="h-4" />
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold text-sm">
                          {hotel.googleRating}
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6">
          {hotel.photos && hotel.photos.length > 0 ? (
            <div className="relative overflow-hidden rounded-lg shadow-md aspect-w-16 aspect-h-9 w-full">
              <img
                src={hotel.photos[0]}
                alt={hotel.name || "Hotel image"}
                className="w-full h-full object-cover"
              />
              {hotel.photos.length > 1 && (
                <div className="absolute bottom-4 right-4 flex gap-2"></div>
              )}
            </div>
          ) : (
            <div className="relative overflow-hidden rounded-lg shadow-md aspect-w-16 aspect-h-9 w-full bg-gray-200 flex items-center justify-center">
              <span className="text-gray-500 text-lg">
                {hotel.name || "No image available"}
              </span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Info className="w-5 h-5" />
                  Hotel Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-lg mb-2">
                      Hotel Details
                    </h4>
                    <div className="space-y-2 text-sm text-gray-600">
                      <p>
                        <strong>Hotel ID:</strong> {hotel.hotelId}
                      </p>
                      <p>
                        <strong>Chain Code:</strong> {hotel.chainCode}
                      </p>
                      {hotel.latitude && hotel.longitude && (
                        <p>
                          <strong>Location:</strong> {hotel.latitude.toFixed(4)},{" "}
                          {hotel.longitude.toFixed(4)}
                        </p>
                      )}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-2">Availability</h4>
                    <div className="flex items-center gap-2">
                      {hotel.available ? (
                        <>
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span className="text-green-600 font-medium">
                            Available
                          </span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4 text-red-500" />
                          <span className="text-red-600 font-medium">
                            Not Available
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bed className="w-5 h-5" />
                  Room Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-semibold text-lg">
                        {primaryOffer.roomType}
                      </h4>
                      <Badge variant="secondary" className="text-xs mt-1">
                        {primaryOffer.roomCategory}
                      </Badge>
                    </div>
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
                  <div className="space-y-3">
                    <div>
                      <h5 className="font-semibold mb-2">Rate Information</h5>
                      <div className="text-sm text-gray-600 space-y-1">
                        <p>
                          <strong>Rate Code:</strong> {primaryOffer.rateCode}
                        </p>
                        <p>
                          <strong>Rate Family:</strong>{" "}
                          {primaryOffer.rateFamilyType}
                        </p>
                        <p>
                          <strong>Commission:</strong>{" "}
                          {primaryOffer.commissionPercentage}%
                        </p>
                      </div>
                    </div>
                    {primaryOffer.lengthOfStayMin &&
                      primaryOffer.lengthOfStayMax && (
                        <div>
                          <h5 className="font-semibold mb-2">
                            Stay Requirements
                          </h5>
                          <p className="text-sm text-gray-600">
                            Min: {primaryOffer.lengthOfStayMin} nights, Max:{" "}
                            {primaryOffer.lengthOfStayMax} nights
                          </p>
                        </div>
                      )}
                  </div>
                </div>

                {primaryOffer.additionalDetailsDescriptions && (
                  <div className="pt-4 border-t">
                    <h5 className="font-semibold mb-2">Room Features</h5>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {primaryOffer.additionalDetailsDescriptions.map(
                        (detail: string, i: number) => (
                          <li key={i} className="flex items-center gap-2">
                            <CheckCircle className="w-3 h-3 text-green-500" />
                            {detail}
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                )}
              </CardContent>
            </Card>

            {(hotel.amenities?.length ?? 0) > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Hotel Amenities</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {hotel.amenities?.map((amenity, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm">
                        {getAmenityIcon(amenity)}
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Booking Policies
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h5 className="font-semibold mb-2">Cancellation Policy</h5>
                    <div className="text-sm text-gray-600 space-y-1">
                      {primaryOffer.policiesCancellations.map(
                        (policy: any, i: number) => (
                          <p key={i}>
                            <strong>
                              {policy.policyType.replace("_", " ")}:
                            </strong>{" "}
                            Until {new Date(policy.deadline).toLocaleString()}
                          </p>
                        )
                      )}
                      <p>
                        <strong>Refund Type:</strong>{" "}
                        {primaryOffer.policiesRefundableCancellationRefund?.replace("_", " ") || "No refund"}
                      </p>
                    </div>
                  </div>
                  <div>
                    <h5 className="font-semibold mb-2">Payment & Guarantee</h5>
                    <div className="text-sm text-gray-600 space-y-1">
                      <p>
                        <strong>Payment Type:</strong>{" "}
                        {primaryOffer.policiesPaymentType}
                      </p>
                      <p>
                        <strong>Guarantee:</strong>{" "}
                        {primaryOffer.guaranteeDescription}
                      </p>
                      {primaryOffer.guaranteeAcceptedCreditCards && (
                        <div className="flex items-center gap-2 mt-2">
                          <CreditCard className="w-4 h-4" />
                          <span>
                            Accepts:{" "}
                            {primaryOffer.guaranteeAcceptedCreditCards.join(
                              ", "
                            )}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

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
                    <span className="font-medium">
                      {new Date(primaryOffer.checkInDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="flex gap-2 items-center">
                      <Calendar className="w-4 h-4" />
                      Check Out
                    </span>
                    <span className="font-medium">
                      {new Date(primaryOffer.checkOutDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="flex gap-2 items-center">
                      <Users className="w-4 h-4" />
                      Guests
                    </span>
                    <span className="font-medium">
                      {primaryOffer.guestsAdults} Adults
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Duration</span>
                    <span className="font-medium">{nights} nights</span>
                  </div>
                </div>
                <Separator />
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Base Price ({nights} nights)</span>
                    <span>
                      {primaryOffer.priceCurrency}{" "}
                      {pricing.basePrice.toFixed(2)}
                    </span>
                  </div>
                  {pricing.includedTaxes > 0 && (
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Taxes & Fees (included)</span>
                      <span>
                        {primaryOffer.priceCurrency}{" "}
                        {pricing.includedTaxes.toFixed(2)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm font-medium border-t pt-2">
                    <span>Subtotal</span>
                    <span>
                      {primaryOffer.priceCurrency}{" "}
                      {pricing.subtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm text-green-700 font-semibold">
                    <span>Discount -15%</span>
                    <span>
                      -{primaryOffer.priceCurrency} {pricing.discountAmount.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between font-bold text-lg pt-2 border-t">
                    <span>Total after discount</span>
                    <span>
                      {primaryOffer.priceCurrency}{" "}
                      {pricing.totalWithDiscount.toFixed(2)}
                    </span>
                  </div>
                  {(primaryOffer.priceCurrency.toUpperCase() !== "UAH" &&
                    primaryOffer.priceCurrency !== "₴") && (
                    <div className="flex justify-between font-bold text-lg pt-2 border-t">
                      <span>Total in UAH</span>
                      <span>
                        UAH {pricing.totalUAH.toFixed(2)}
                      </span>
                    </div>
                  )}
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
                <div className="text-xs text-gray-500 text-center mt-2 space-y-1">
                  <p>
                    Free cancellation until{" "}
                    {new Date(
                      primaryOffer.policiesCancellations[0]?.deadline
                    ).toLocaleString()}
                  </p>
                  {pricing.excludedTaxes > 0 && (
                    <p className="text-orange-600">
                      * Additional taxes to be paid at hotel
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* --- PAYMENT MODAL --- */}
      {openPayment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold mb-4">Monobank Payment</h3>
            <div className="mb-3">
              <div className="flex items-center justify-between mb-1">
                <span className="font-semibold">
                  Amount to pay (with 15% discount):
                </span>
                <span className="text-lg font-bold text-primary">
                  UAH {pricing.totalUAH.toFixed(2)}
                </span>
              </div>
              <div className="text-xs text-gray-500">
                {primaryOffer.priceCurrency !== "UAH" &&
                primaryOffer.priceCurrency !== "₴"
                  ? `Сумма автоматически конвертируется из ${primaryOffer.priceCurrency} в гривну по курсу ${USD_TO_UAH}`
                  : ""}
              </div>
            </div>
            <Button
              className="w-full bg-gradient-to-r from-lime-600 to-green-500 text-white font-semibold"
              disabled={monoLoading}
              onClick={handleMonobankPay}
            >
              {monoLoading ? "Создаём ссылку..." : "Оплатить через Monobank"}
            </Button>
            {monoError && (
              <div className="text-red-600 text-sm mt-2">{monoError}</div>
            )}
            {monoUrl && (
              <a
                href={monoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block mt-4 text-green-700 font-semibold underline text-center flex items-center gap-2 justify-center"
              >
                <ExternalLink className="h-4 w-4" />
                Перейти к оплате
              </a>
            )}
            <Button
              variant="secondary"
              onClick={() => setOpenPayment(false)}
              className="w-full mt-4"
            >
              Отмена
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default HotelDetails;
