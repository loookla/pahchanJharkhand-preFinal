import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle, Calendar, MapPin, Users, CreditCard, Leaf, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function BookingConfirmation() {
  const location = useLocation();
  const navigate = useNavigate();
  const bookingData = location.state?.data;
  const bookingType = location.state?.type;

  if (!bookingData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">No Booking Found</h1>
          <Button onClick={() => navigate('/')}>Go Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-[#212121] px-4 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <ArrowLeft 
              onClick={() => navigate('/')} 
              className="w-6 h-6 text-white cursor-pointer hover:text-gray-300" 
            />
            <h1 className="text-white text-xl font-bold">Booking Confirmation</h1>
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Success Message */}
        <div className="text-center mb-8">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Booking Confirmed!</h1>
          <p className="text-gray-600">Your {bookingType === 'hotel' ? 'hotel' : 'tour guide'} booking has been successfully confirmed.</p>
        </div>

        {/* Booking Details */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold mb-4">Booking Details</h2>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Booking ID:</span>
                <span className="font-mono font-semibold">{bookingData.bookingId}</span>
              </div>
              
              {bookingType === 'hotel' ? (
                <>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Hotel:</span>
                    <span className="font-semibold">{bookingData.hotel.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Check-in:</span>
                    <span>{new Date(bookingData.checkIn).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Check-out:</span>
                    <span>{new Date(bookingData.checkOut).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Guests:</span>
                    <span>{bookingData.guests}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Rooms:</span>
                    <span>{bookingData.rooms}</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Guide:</span>
                    <span className="font-semibold">{bookingData.guide.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date:</span>
                    <span>{new Date(bookingData.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Time:</span>
                    <span>{bookingData.time}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Duration:</span>
                    <span>{bookingData.duration} hours</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">People:</span>
                    <span>{bookingData.guests}</span>
                  </div>
                </>
              )}
              
              <div className="border-t pt-3">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total Amount:</span>
                  <span className="text-green-600">₹{bookingData.totalAmount?.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Eco Token Reward */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex items-center">
              <Leaf className="w-8 h-8 text-green-600 mr-4" />
              <div>
                <h3 className="text-xl font-bold text-green-800">Eco Token Reward!</h3>
                <p className="text-green-600">
                  You've earned <span className="font-bold text-lg">{bookingData.ecoTokensEarned} Eco Tokens</span> for your sustainable choice!
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  Use these tokens to get discounts on local handicrafts and experiences.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Info */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <h3 className="text-lg font-bold mb-3">Contact Information</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Name:</span>
                <span>{bookingData.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Email:</span>
                <span>{bookingData.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Phone:</span>
                <span>{bookingData.phone}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Button 
            onClick={() => navigate('/eco-tokens')}
            className="flex-1 bg-green-600 hover:bg-green-700"
          >
            <Leaf className="w-4 h-4 mr-2" />
            View Eco Tokens
          </Button>
          <Button 
            onClick={() => navigate('/heritage-haat')}
            className="flex-1 bg-amber-600 hover:bg-amber-700"
          >
            Shop Handicrafts
          </Button>
          <Button 
            onClick={() => navigate('/')}
            variant="outline"
            className="flex-1"
          >
            Back to Home
          </Button>
        </div>

        <div className="text-center mt-6">
          <p className="text-sm text-gray-500">
            A confirmation email has been sent to {bookingData.email}
          </p>
        </div>
      </div>
    </div>
  );
}
