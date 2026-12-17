
/* =========================================
   SOURA DICTIONARY
   Application Configuration
   File: assets/js/config.js
========================================= */

/**
 * Public Appwrite project configuration.
 *
 * These values identify your Appwrite project.
 * Never put an API key or private secret here.
 */

export const APPWRITE_CONFIG = Object.freeze({
  endpoint: "https://nyc.cloud.appwrite.io/v1",

  projectId: "6b236db10022e5c91167",

  databaseId: "soura_dictionary_db",

  tableId: "dictionary_words"
});

/**
 * Dictionary column names.
 *
 * Keep these names identical to the columns
 * created in your Appwrite TablesDB table.
 */

export const DICTIONARY_FIELDS = Object.freeze({
  soura: "souraword",

  odia: "odiaMeaning",

  english: "englishMeaning",

  searchText: "searchText"
});

/**
 * Supported dictionary languages.
 */

export const SUPPORTED_LANGUAGES = Object.freeze([
  "soura",
  "odia",
  "english"
]);

/**
 * Application settings.
 */

export const APP_CONFIG = Object.freeze({
  appName: "Soura Dictionary",

  defaultPageSize: 20,

  maximumPageSize: 50,

  minimumSearchLength: 1,

  unicodeNormalization: "NFC"
});
