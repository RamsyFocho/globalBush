// app/cancel-booking/page.tsx
"use client";
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

export default function CancelBookingPage() {
  const searchParams = useSearchParams();
  const confirmationId = searchParams.get('confirmation_id');
  
  const [bookingDetails, setBookingDetails] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isCancelling, setIsCancelling] = useState(false);
  const [cancellationResult, setCancellationResult] = useState<{
    success: boolean;
    message: string;
  } | null>(null);

  useEffect(() => {
    if (confirmationId) {
      fetchBookingDetails(confirmationId);
    } else {
      setIsLoading(false);
    }
  }, [confirmationId]);

  const fetchBookingDetails = async (confirmationId: string) => {
    try {
      const response = await fetch(`/api/transfers/details/`,{
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          confirmationId: confirmationId,
        }),
      });
      if (response.ok) {
        const data = await response.json();
        setBookingDetails(data);
      } else {
        throw new Error('Booking not found');
      }
    } catch (error) {
      console.error('Error fetching booking details:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancelBooking = async () => {
    if (!confirmationId) return;

    setIsCancelling(true);
    try {
      const response = await fetch('/api/transfers/cancel', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          confirmationId: confirmationId,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        setCancellationResult({
          success: true,
          message: result.message || 'Your booking has been successfully cancelled.',
        });
      } else {
        setCancellationResult({
          success: false,
          message: result.error || 'Failed to cancel booking. Please try again.',
        });
      }
    } catch (error) {
      setCancellationResult({
        success: false,
        message: 'An error occurred while cancelling your booking. Please try again.',
      });
    } finally {
      setIsCancelling(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatTime = (timeString: string) => {
    return new Date(`2000-01-01T${timeString}`).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-blue-600" />
          <p className="text-gray-600">Loading booking details...</p>
        </div>
      </div>
    );
  }

  if (!confirmationId) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-600">
              <XCircle className="h-6 w-6" />
              Invalid Request
            </CardTitle>
            <CardDescription>
              No booking confirmation ID provided in the URL.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">
              Please check your email for the correct cancellation link or contact customer support.
            </p>
            <Button asChild>
              <a href="/">Return to Homepage</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (cancellationResult) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className={`flex items-center gap-2 ${
              cancellationResult.success ? 'text-green-600' : 'text-red-600'
            }`}>
              {cancellationResult.success ? (
                <CheckCircle className="h-6 w-6" />
              ) : (
                <XCircle className="h-6 w-6" />
              )}
              {cancellationResult.success ? 'Booking Cancelled' : 'Cancellation Failed'}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert className={cancellationResult.success ? 'bg-green-50' : 'bg-red-50'}>
              {cancellationResult.success ? (
                <CheckCircle className="h-4 w-4 text-green-600" />
              ) : (
                <XCircle className="h-4 w-4 text-red-600" />
              )}
              <AlertDescription className={cancellationResult.success ? 'text-green-800' : 'text-red-800'}>
                {cancellationResult.message}
              </AlertDescription>
            </Alert>
            
            {cancellationResult.success && (
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2">What happens next?</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• You will receive a cancellation confirmation email</li>
                  <li>• Refund will be processed within 5-7 business days</li>
                  <li>• Contact support if you have any questions</li>
                </ul>
              </div>
            )}
            
            <div className="flex gap-3 pt-4">
              <Button asChild className="flex-1">
                <a href="/">Return to Homepage</a>
              </Button>
              {!cancellationResult.success && (
                <Button 
                  onClick={handleCancelBooking}
                  disabled={isCancelling}
                  className="flex-1 bg-red-600 hover:bg-red-700"
                >
                  {isCancelling ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    'Try Again'
                  )}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Cancel Booking</h1>
          <p className="text-gray-600">
            Confirmation Number: <span className="font-mono font-semibold">{confirmationId}</span>
          </p>
        </div>

        {/* Warning Alert */}
        <Alert className="bg-yellow-50 border-yellow-200 mb-6">
          <AlertTriangle className="h-4 w-4 text-yellow-600" />
          <AlertDescription className="text-yellow-800">
            <strong>Important:</strong> Please review your booking details before proceeding with cancellation.
          </AlertDescription>
        </Alert>

        {/* Booking Details */}
        {bookingDetails && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Booking Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="font-semibold text-gray-700">Customer Name</label>
                  <p className="text-gray-900">{bookingDetails.customerName}</p>
                </div>
                <div>
                  <label className="font-semibold text-gray-700">Status</label>
                  <p className="text-gray-900">{bookingDetails.status}</p>
                </div>
                <div>
                  <label className="font-semibold text-gray-700">Transfer Date</label>
                  <p className="text-gray-900">
                    {formatDate(bookingDetails.transferDescription.outboundDetails.transferDetails.pickupDate)}
                  </p>
                </div>
                <div>
                  <label className="font-semibold text-gray-700">Pickup Time</label>
                  <p className="text-gray-900">
                    {formatTime(bookingDetails.transferDescription.outboundDetails.transferDetails.pickupTime)}
                  </p>
                </div>
                <div className="md:col-span-2">
                  <label className="font-semibold text-gray-700">Route</label>
                  <p className="text-gray-900">
                    {bookingDetails.transferDescription.outboundDetails.transferDetails.origin} → {' '}
                    {bookingDetails.transferDescription.outboundDetails.transferDetails.destination}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Cancellation Policy */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Cancellation Policy</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-gray-600">
              <li>• Free cancellation up to 24 hours before pickup time</li>
              <li>• 50% refund for cancellations within 24 hours of pickup</li>
              <li>• No refund for no-shows or cancellations after pickup time</li>
              <li>• Refunds processed within 5-7 business days</li>
            </ul>
          </CardContent>
        </Card>

        {/* Confirmation Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-600">
              <AlertTriangle className="h-5 w-5" />
              Confirm Cancellation
            </CardTitle>
            <CardDescription>
              Are you sure you want to cancel this booking? This action cannot be undone.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-red-50 p-4 rounded-lg border border-red-200">
              <p className="text-red-800 text-sm">
                <strong>Warning:</strong> Once cancelled, this booking will be immediately terminated 
                and any associated services will be cancelled.
              </p>
            </div>
            
            <div className="flex gap-3 pt-2">
              <Button 
                asChild
                variant="outline"
                className="flex-1"
              >
                <a href="/">Go Back</a>
              </Button>
              <Button 
                onClick={handleCancelBooking}
                disabled={isCancelling}
                className="flex-1 bg-red-600 hover:bg-red-700"
              >
                {isCancelling ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    Cancelling...
                  </>
                ) : (
                  <>
                    <XCircle className="h-4 w-4 mr-2" />
                    Cancel Booking
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Support Information */}
        <div className="text-center mt-8 text-sm text-gray-500">
          <p>Need help? Contact our support team at support@globalbushtravel.com</p>
        </div>
      </div>
    </div>
  );
}