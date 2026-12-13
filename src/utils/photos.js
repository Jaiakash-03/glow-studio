export function photoPath(folder, name) {
  return `${import.meta.env.BASE_URL}images/${folder}/${slug(name)}.jpg`
}