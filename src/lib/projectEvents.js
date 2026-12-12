/** Lets the ⌘K palette open a project's Details modal without shared React state. */
export const OPEN_PROJECT = 'open-project';
export const openProject = (slug) => window.dispatchEvent(new CustomEvent(OPEN_PROJECT, { detail: slug }));
