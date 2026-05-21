export const calculateRefund = (
  deposit,
  damageLevel
) => {

  switch (damageLevel) {

    case "none":
      return deposit;

    case "minor":
      return deposit * 0.9;

    case "moderate":
      return deposit * 0.6;

    case "severe":
      return deposit * 0.2;

    default:
      return 0;
  }
};