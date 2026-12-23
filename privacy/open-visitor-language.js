const withoutCountry = (languageTag) => languageTag.split('-')[0];

const translations = [...document.querySelectorAll('link[hreflang]')];
const visitorTranslation = navigator.languages
  .map((language) => translations.find(({ hreflang }) => withoutCountry(hreflang) === withoutCountry(language)))
  .find(Boolean);

if (visitorTranslation && visitorTranslation.hreflang !== document.documentElement.lang) {
  const languageFolder = visitorTranslation.href.split('/').at(-2);
  location.replace(`${languageFolder}/`);
}
