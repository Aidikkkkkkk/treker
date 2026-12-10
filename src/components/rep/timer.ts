export function formatStaticTime(isoString: string): string {
   const date = new Date(isoString);
   if (Number.isNaN(date.getTime())) return isoString;
   return date
      .toLocaleTimeString("ru-RU", {
         hour: "2-digit",
         minute: "2-digit",
      })
      .replaceAll(":", ".");
}
