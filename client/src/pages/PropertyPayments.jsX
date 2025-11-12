<div className="flex gap-3 justify-center">
  <button
    onClick={() => handlePayment("security")}
    className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
  >
    Pay Security Deposit
  </button>

  <button
    onClick={() => handlePayment("rent")}
    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
  >
    Pay Rent
  </button>
</div>
