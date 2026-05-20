db.properties.updateMany(
  {},
  [
    {
      $set: {
        pricePerMonth: { $ifNull: ["$price", 10000] },
        securityDeposit: { $ifNull: ["$price", 10000] }
      }
    }
  ]
)
