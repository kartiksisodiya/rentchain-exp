import React, { useEffect, useState } from "react";
import axios from "axios";

export default function LandlordBookings() {

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchBookings = async () => {

      try {

        const res = await axios.get(
          "http://localhost:4000/api/v1/bookings/landlord",
          {
            withCredentials: true,
          }
        );

        setBookings(res.data.bookings || []);

      } catch (error) {

        console.error(error);

      } finally {

        setLoading(false);
      }
    };

    fetchBookings();

  }, []);

  if (loading) {
    return (
      <div className="p-6">
        Loading bookings...
      </div>
    );
  }

  return (
    <div className="p-6 min-h-screen bg-gray-50">

      <h1 className="text-4xl font-bold mb-8">
        Property Bookings
      </h1>

      {bookings.length === 0 ? (

        <p>No bookings found.</p>

      ) : (

        <div className="grid gap-8">

          {bookings.map((booking) => (

            <div
              key={booking._id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden border"
            >

              <img
                src={
                  booking.propertyId?.images?.[0]
                    ? booking.propertyId.images[0].startsWith("http")
                      ? booking.propertyId.images[0]
                      : `http://localhost:4000/${booking.propertyId.images[0]}`
                    : "/sample/placeholder.jpg"
                }
                alt=""
                className="w-full h-72 object-cover"
              />

              <div className="p-6">

                <h2 className="text-3xl font-bold">
                  {booking.propertyId?.title}
                </h2>

                <p className="mt-2 text-gray-500">
                  📍 {booking.propertyId?.location}
                </p>

                <div className="grid grid-cols-2 gap-4 mt-6">

                  <div className="bg-gray-100 p-4 rounded-xl">
                    <p className="text-sm text-gray-500">
                      Rent
                    </p>

                    <h3 className="text-2xl font-bold">
                      ₹{booking.rentTotalINR}
                    </h3>
                  </div>

                  <div className="bg-gray-100 p-4 rounded-xl">
                    <p className="text-sm text-gray-500">
                      Deposit
                    </p>

                    <h3 className="text-2xl font-bold">
                      ₹{booking.depositINR}
                    </h3>
                  </div>

                </div>

                <div className="mt-6 space-y-3">

                  <p>
                    <span className="font-semibold">
                      Tenant:
                    </span>{" "}
                    {booking.tenantId?.name}
                  </p>

                  <p>
                    <span className="font-semibold">
                      Email:
                    </span>{" "}
                    {booking.tenantId?.email}
                  </p>

                  <p>
                    <span className="font-semibold">
                      Months:
                    </span>{" "}
                    {booking.monthsBooked}
                  </p>

                  <p>
                    <span className="font-semibold">
                      Status:
                    </span>

                    <span className="ml-2 text-green-600 font-bold">
                      {booking.status}
                    </span>
                  </p>

                </div>

              </div>
            </div>
          ))}

        </div>
      )}
    </div>
  );
}