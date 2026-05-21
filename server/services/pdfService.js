import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";

export const generateLeasePDF = async (
  booking
) => {

  return new Promise((resolve, reject) => {

    try {

      const dir = path.join(
        process.cwd(),
        "uploads",
        "leases"
      );

      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, {
          recursive: true,
        });
      }

      const filename = `lease-${booking._id}.pdf`;

      const filepath = path.join(
        dir,
        filename
      );

      const doc = new PDFDocument();

      const stream = fs.createWriteStream(
        filepath
      );

      doc.pipe(stream);

      /* =====================================
         TITLE
      ===================================== */

      doc
        .fontSize(24)
        .text(
          "RENTCHAIN LEASE AGREEMENT",
          {
            align: "center",
          }
        );

      doc.moveDown(2);

      /* =====================================
         PROPERTY
      ===================================== */

      doc
        .fontSize(18)
        .text("Property Details");

      doc.moveDown();

      doc
        .fontSize(12)
        .text(
          `Property: ${
            booking.propertyId?.title || ""
          }`
        );

      doc.text(
        `Location: ${
          booking.propertyId?.location || ""
        }`
      );

      doc.moveDown(2);

      /* =====================================
         TENANT
      ===================================== */

      doc
        .fontSize(18)
        .text("Tenant Details");

      doc.moveDown();

      doc
        .fontSize(12)
        .text(
          `Tenant: ${
            booking.tenantId?.name || ""
          }`
        );

      doc.text(
        `Email: ${
          booking.tenantId?.email || ""
        }`
      );

      doc.moveDown(2);

      /* =====================================
         LANDLORD
      ===================================== */

      doc
        .fontSize(18)
        .text("Landlord Details");

      doc.moveDown();

      doc
        .fontSize(12)
        .text(
          `Landlord: ${
            booking.landlordId?.name || ""
          }`
        );

      doc.text(
        `Email: ${
          booking.landlordId?.email || ""
        }`
      );

      doc.moveDown(2);

      /* =====================================
         FINANCIALS
      ===================================== */

      doc
        .fontSize(18)
        .text("Financial Terms");

      doc.moveDown();

      doc
        .fontSize(12)
        .text(
          `Monthly Rent: ₹${booking.rentTotalINR}`
        );

      doc.text(
        `Security Deposit: ₹${booking.depositINR}`
      );

      doc.text(
        `Months Booked: ${booking.monthsBooked}`
      );

      doc.moveDown(2);

      /* =====================================
         TERMS
      ===================================== */

      doc
        .fontSize(18)
        .text("Terms & Conditions");

      doc.moveDown();

      const terms = [
        "1. Tenant must pay rent before due date.",
        "2. Smoking is prohibited unless allowed.",
        "3. Pets are not allowed without permission.",
        "4. Security deposit is locked in escrow.",
        "5. Deposit refund depends on damages.",
        "6. Severe damages may lead to deductions.",
        "7. Illegal activities terminate lease.",
        "8. Utility bills are tenant responsibility.",
        "9. Blockchain records are immutable proof.",
      ];

      terms.forEach((term) => {
        doc.fontSize(12).text(term);
      });

      doc.moveDown(2);

      /* =====================================
         BLOCKCHAIN
      ===================================== */

      doc
        .fontSize(18)
        .text("Blockchain Information");

      doc.moveDown();

      doc
        .fontSize(12)
        .text(
          `Contract Address: ${
            booking.contractAddress || "Pending"
          }`
        );

      doc.text(
        `Transaction Hash: ${
          booking.deploymentTxHash || "Pending"
        }`
      );

      doc.moveDown(2);

      /* =====================================
         SIGNATURES
      ===================================== */

      doc
        .fontSize(18)
        .text("Digital Signatures");

      doc.moveDown();

      doc
        .fontSize(12)
        .text(
          `Tenant Signed: ${
            booking.tenantSigned
              ? "YES"
              : "NO"
          }`
        );

      doc.text(
        `Landlord Signed: ${
          booking.landlordSigned
            ? "YES"
            : "NO"
        }`
      );

      doc.moveDown(3);

      doc.text(
        "This lease agreement is digitally generated and blockchain verified."
      );

      doc.end();

      stream.on("finish", () => {
        resolve(
          `/uploads/leases/${filename}`
        );
      });

    } catch (error) {

      reject(error);
    }
  });
};