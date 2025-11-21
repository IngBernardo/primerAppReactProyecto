//Mock Expo Winter runtime
global.__ExpoImportMetaRegistry = {};

//Mock struckturedClone 
global.structuredClone = (obj) => JSON.parse(JSON.stringify(obj));

jest.mock('@expo/vector-icons', () => ({
  Ionicons: () => null,
}));
