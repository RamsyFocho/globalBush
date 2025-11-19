"use client";
import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { AlertCircle, CheckCircle, XCircle, Calendar, MapPin, Clock, ArrowLeft, Loader } from 'lucide-react';
import {clientApi} from "@/lib/api/activity/clientApi"; // Import your API functions
import { useSearchParams } from 'next/navigation';
import { toast } from '@/components/ui/use-toast';

export default function BookingCancellationPage() {
  const queryClient = useQueryClient();
  
  // Get confirmation number from URL params
  const getConfirmationNumberFromUrl = () => {
    const params = useSearchParams();
    return params.get('confirmation_id');
  };

  const confirmationNumber = getConfirmationNumberFromUrl();
  console.log(confirmationNumber);
  const [reason, setReason] = useState('');
  const [additionalComments, setAdditionalComments] = useState('');

  // Fetch booking details using React Query
  const { 
    data: bookingData, 
    isLoading, 
    error: fetchError,
    isError 
  } = useQuery({
    queryKey: ['booking', confirmationNumber],
    queryFn: () => clientApi.bookingDetails(confirmationNumber),
    enabled: !!confirmationNumber, // Only run if confirmationNumber exists
    retry: 1,
  });

  // Cancel booking mutation
  const payload = {
    confirmation_id:confirmationNumber
  }
  const cancelBookingMutation = useMutation({
    mutationFn: () => clientApi.cancel(payload),
    onSuccess: () => {
        // toast.
      // Invalidate and refetch booking details to get updated status
      queryClient.invalidateQueries(['booking', confirmationNumber]);
    },
  });

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const formatCancellationDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const calculateRefundAmount = () => {
    if (!bookingData || !bookingData.activities?.[0]?.cancellationPolicies?.[0]) return null;
    
    const policy = bookingData.activities[0].cancellationPolicies[0];
    const cancellationDeadline = new Date(policy.dateFrom);
    const now = new Date();
    
    if (now <= cancellationDeadline) {
      return {
        eligible: true,
        amount: "Full refund",
        fee: policy.amount
      };
    } else {
      return {
        eligible: false,
        amount: "No refund",
        fee: policy.amount
      };
    }
  };

  const handleCancellation = async () => {
    // if (!reason) {
    //     alert("You sure you still want to cancell???");
    //   // You might want to handle this validation differently
    //   return;
    // }

    cancelBookingMutation.mutate();
  };

  // Handle loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <Loader className="w-8 h-8 text-slate-600 animate-spin mx-auto mb-4" />
          <p className="text-slate-600">Loading booking details...</p>
        </div>
      </div>
    );
  }

  // Handle fetch error or no confirmation number
  if (isError || !confirmationNumber || !bookingData) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-lg shadow-sm border border-slate-200 p-8 text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <XCircle className="w-8 h-8 text-red-600" />
          </div>
          <h2 className="text-xl font-semibold text-slate-800 mb-2">
            {!confirmationNumber ? 'Missing Confirmation Number' : 'Booking Not Found'}
          </h2>
          <p className="text-slate-600 mb-6">
            {!confirmationNumber 
              ? 'Please provide a confirmation number in the URL.' 
              : 'We couldn\'t find a booking with the provided confirmation number.'}
          </p>
          <button className="w-full bg-slate-700 text-white px-6 py-3 rounded-lg hover:bg-slate-800 transition-colors">
            Return to Home
          </button>
        </div>
      </div>
    );
  }

  // Check if booking is already cancelled
  const isAlreadyCancelled = bookingData.status === "CANCELLED";
  const refundInfo = calculateRefundAmount();

  if (isAlreadyCancelled || cancelBookingMutation.isSuccess) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full bg-white rounded-lg shadow-sm border border-slate-200 p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-semibold text-slate-800 mb-2">
              {isAlreadyCancelled ? 'Booking Already Cancelled' : 'Cancellation Confirmed'}
            </h2>
            <p className="text-slate-600">
              {isAlreadyCancelled 
                ? 'This booking has already been cancelled.' 
                : 'Your booking has been successfully cancelled'}
            </p>
          </div>

          <div className="bg-slate-50 rounded-lg p-6 mb-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-slate-600 mb-1">Confirmation Number</p>
                <p className="font-semibold text-slate-800 font-mono">{bookingData.confirmationNumber}</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">Customer Name</p>
                <p className="font-semibold text-slate-800">{bookingData.customerName}</p>
              </div>
            </div>
          </div>

          <div className="border border-slate-200 rounded-lg p-6 mb-6">
            <h3 className="font-semibold text-slate-800 mb-3">
              {isAlreadyCancelled ? 'Cancelled Activity' : 'Cancelled Activity'}
            </h3>
            <p className="text-slate-700 mb-2">{bookingData.activities[0].activityName}</p>
            <p className="text-sm text-slate-600">Date: {formatDate(bookingData.activities[0].dateFrom)}</p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
            <h3 className="font-semibold text-slate-800 mb-3">What Happens Next?</h3>
            <ul className="space-y-2 text-sm text-slate-700">
              <li className="flex gap-2">
                <span className="text-blue-600">•</span>
                <span>A confirmation email has been sent to {bookingData.customerEmail}</span>
              </li>
              <li className="flex gap-2">
                <span className="text-blue-600">•</span>
                <span>Refunds will be processed within 5-7 business days</span>
              </li>
              <li className="flex gap-2">
                <span className="text-blue-600">•</span>
                <span>The refund will be credited to your original payment method</span>
              </li>
              <li className="flex gap-2">
                <span className="text-blue-600">•</span>
                <span>You'll receive a notification once the refund is processed</span>
              </li>
            </ul>
          </div>

          <button className="w-full bg-slate-700 text-white px-6 py-3 rounded-lg hover:bg-slate-800 transition-colors flex items-center justify-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Return to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <button className="flex items-center gap-2 text-slate-600 hover:text-slate-800 transition-colors mb-4">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Back to booking</span>
          </button>
          <h1 className="text-3xl font-semibold text-slate-800">Cancel Booking</h1>
          <p className="text-slate-600 mt-2">Please review the details before cancelling your reservation</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Booking Details */}
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <h2 className="text-lg font-semibold text-slate-800 mb-4">Booking Details</h2>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3 pb-4 border-b border-slate-200">
                  <MapPin className="w-5 h-5 text-slate-600 mt-1 flex-shrink-0" />
                  <div className="flex-1">
                    <h3 className="font-medium text-slate-800 mb-1">
                      {bookingData.activities[0].activityName}
                    </h3>
                    <p className="text-sm text-slate-600">Provider: {bookingData.activities[0].providerName}</p>
                    <p className="text-sm text-slate-500 mt-1">Reference: {bookingData.activities[0].activityReference}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-slate-600 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-slate-700 mb-1">Activity Date</p>
                    <p className="text-slate-800">{formatDate(bookingData.activities[0].dateFrom)}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Cancellation Form */}
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <h2 className="text-lg font-semibold text-slate-800 mb-4">Reason for Cancellation</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-3">
                    Please select a reason <span className="text-red-600">*</span>
                  </label>
                  <div className="space-y-2">
                    {[
                      'Change of plans',
                      'Found a better alternative',
                      'Scheduling conflict',
                      'Personal reasons',
                      'Weather concerns',
                      'Health issues',
                      'Other'
                    ].map((option) => (
                      <label key={option} className="flex items-center gap-3 p-3 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors">
                        <input
                          type="radio"
                          name="reason"
                          value={option}
                          checked={reason === option}
                          onChange={(e) => setReason(e.target.value)}
                          className="w-4 h-4 text-slate-700 cursor-pointer"
                        />
                        <span className="text-slate-700">{option}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Additional Comments (Optional)
                  </label>
                  <textarea
                    value={additionalComments}
                    onChange={(e) => setAdditionalComments(e.target.value)}
                    placeholder="Tell us more about your reason for cancellation..."
                    rows="4"
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-transparent resize-none"
                  />
                </div>

                {cancelBookingMutation.isError && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-start gap-2">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-red-700">
                      {cancelBookingMutation.error?.message || 'Failed to cancel booking. Please try again.'}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Refund Information */}
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <h3 className="font-semibold text-slate-800 mb-4">Refund Information</h3>
              
              <div className={`rounded-lg p-4 mb-4 ${refundInfo?.eligible ? 'bg-green-50 border border-green-200' : 'bg-amber-50 border border-amber-200'}`}>
                <p className={`text-sm font-medium mb-1 ${refundInfo?.eligible ? 'text-green-800' : 'text-amber-800'}`}>
                  {refundInfo?.eligible ? 'Full Refund Eligible' : 'Limited Refund'}
                </p>
                <p className={`text-2xl font-bold ${refundInfo?.eligible ? 'text-green-900' : 'text-amber-900'}`}>
                  {refundInfo?.amount || 'Calculating...'}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <Clock className="w-4 h-4 text-slate-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-slate-700">Cancellation Deadline</p>
                    <p className="text-sm text-slate-600">
                      {formatCancellationDate(bookingData.activities[0].cancellationPolicies[0].dateFrom)}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200">
                  <p className="text-xs text-slate-600">
                    Refunds are processed within 5-7 business days and will be credited to your original payment method.
                  </p>
                </div>
              </div>
            </div>

            {/* Customer Info */}
            <div className="bg-slate-50 rounded-lg border border-slate-200 p-6">
              <h3 className="font-semibold text-slate-800 mb-3">Customer Information</h3>
              <div className="space-y-2 text-sm">
                <div>
                  <p className="text-slate-600">Name</p>
                  <p className="text-slate-800 font-medium">{bookingData.customerName}</p>
                </div>
                <div>
                  <p className="text-slate-600">Email</p>
                  <p className="text-slate-800 font-medium">{bookingData.customerEmail}</p>
                </div>
                <div>
                  <p className="text-slate-600">Confirmation #</p>
                  <p className="text-slate-800 font-medium font-mono">{bookingData.confirmationNumber}</p>
                </div>
              </div>
            </div>

            {/* Cancel Button */}
            <button
              onClick={handleCancellation}
              disabled={cancelBookingMutation.isLoading || !reason}
              className="w-full bg-red-600 text-white px-6 py-4 rounded-lg font-semibold hover:bg-red-700 transition-colors disabled:bg-slate-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {cancelBookingMutation.isLoading ? (
                <>
                  <Loader className="w-5 h-5 animate-spin" />
                  Processing Cancellation...
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5" />
                  Confirm Cancellation
                </>
              )}
            </button>

            <p className="text-xs text-center text-slate-500">
              By clicking "Confirm Cancellation", you agree to cancel this booking according to the cancellation policy.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}