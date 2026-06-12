const calculateDaysLeft = (date) => {

  const today = new Date();

  const target = new Date(date);

  target.setFullYear(today.getFullYear());

  if (target < today) {
    target.setFullYear(today.getFullYear() + 1);
  }

  const diff = target - today;

  return Math.ceil(
    diff / (1000 * 60 * 60 * 24)
  );
};

export default calculateDaysLeft;