export function pageMeta(title: string, description: string) {
  if (title.length > 60) throw new Error(`Title is ${title.length} characters: ${title}`);
  if (description.length > 160) throw new Error(`Description is ${description.length} characters: ${description}`);
  return { title, description };
}

export function cityTitle(city: string) {
  return `${city} Mobile Golf Simulator Rental | Center Cut`;
}

export function cityDescription(city: string, angle: string) {
  const lead = angle.charAt(0).toLowerCase() + angle.slice(1);
  return `Mobile golf simulator rental in ${city}, Colorado for ${lead}. Request a custom quote.`;
}
