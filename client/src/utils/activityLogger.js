export const logActivity = (text) => {
  const activity = JSON.parse(localStorage.getItem("activity")) || [];

  activity.unshift({
    text,
    time: new Date().toLocaleString()
  });

  localStorage.setItem("activity", JSON.stringify(activity));
};
