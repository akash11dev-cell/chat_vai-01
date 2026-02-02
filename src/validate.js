export const validateForm = (name, bio, location) => {
  const errors = {}

  if (!name.trim()) {
    errors.name = "Name is required"
  }

  if (!bio?.trim()) {
    errors.bio = "Bio is required"
  }

  if (!location?.trim()) {
    errors.location = "Location is required"
  }

  return errors
}
