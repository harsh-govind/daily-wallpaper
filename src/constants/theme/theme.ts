export const THEME_STORAGE_KEY = "wallpaper-garden:theme";

export const THEME_CHANGE_EVENT = "wallpaper-garden:theme-change";

export const DARK_MEDIA_QUERY = "(prefers-color-scheme: dark)";

export const DARK_CLASS = "dark";

export const THEME_INIT_SCRIPT = `(function(){try{var p=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});var d=p==="dark"||(p!=="light"&&matchMedia(${JSON.stringify(DARK_MEDIA_QUERY)}).matches);var r=document.documentElement;r.classList.toggle(${JSON.stringify(DARK_CLASS)},d);r.style.colorScheme=d?"dark":"light";}catch(e){}})();`;
