import { API_ROUTES, ROUTES } from "@/constants/app/routes";

export function templatePath(slug: string) {
  return `${ROUTES.templates}/${slug}`;
}

export function templateImagePath(slug: string, params?: URLSearchParams) {
  const path = `${API_ROUTES.templatesBase}/${slug}/${API_ROUTES.templateVersion}`;
  return params && params.size ? `${path}?${params}` : path;
}
