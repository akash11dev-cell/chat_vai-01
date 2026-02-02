export function formateTime(time) {
  const date = new Date(time);
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = date.getSeconds();
  const formattedTime = `${hours}:${minutes}:${seconds}`;
  return formattedTime;
}
// convert date to minutes or chat features like 1m ago
export function formatTimeAgo(time) {
  const now = new Date();
  const date = new Date(time);
  const diff = now - date;
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) {
    return "Just now";
  } else if (minutes < 60) {
    return `${minutes}m ago`; 
  } else {
    return `${Math.floor(minutes / 60)}h ago`;
  }
}