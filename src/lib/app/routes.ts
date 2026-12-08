import { API_ROUTES, ROUTES } from "@/constants/app/routes";

export function templatePath(slug: string) {
  return `${ROUTES.templates}/${slug}`;
}

export function templateImagePath(slug: string, params?: URLSearchParams) {
  const path = `${API_ROUTES.templatesBase}/${slug}/${API_ROUTES.templateVersion}`;
  return params && params.size ? `${path}?${params}` : path;
}

export function wallpaperPath(id: string) {
  return `${ROUTES.wallpapers}/${id}`;
}

export function wallpaperApiPath(id?: string) {
  return id ? `${API_ROUTES.wallpapers}/${id}` : API_ROUTES.wallpapers;
}

export function savedImagePath(id: string) {
  return `${API_ROUTES.savedImage}/${id}`;
}
