export const getCurrentTZDate = (date) => {
  let currentDate = new Date(date);
  let localDate = new Date();
  currentDate.setHours(
    currentDate.getHours() - localDate.getTimezoneOffset() / 60
  );
  return currentDate;
};

export const getFormatDate = (date) => {
  if (!date) return "Н/Д";
  let currentDate = getCurrentTZDate(date);
  return currentDate.toLocaleString("ru", {
    hour: "numeric",
    minute: "numeric",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    timeZone: "Europe/Moscow",
  });
};

export const getSeconds = (time) => {
  var timeArr = time.split(":");
  return +timeArr[0] * 60 * 60 + +timeArr[1] * 60 + +timeArr[2];
};

export const getFormatTime = (time) => {
  var timeArr = time.split(".");
  return timeArr[0];
};
