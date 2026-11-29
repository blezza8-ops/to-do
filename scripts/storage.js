function getStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch (error) {
    console.error(`Не удалось прочитать "${key}" из localStorage`, error);
    return null;
  }
}

function setStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    console.error(`Не удалось записать "${key}" в localStorage`, error);
  }
}

function getStorageJson(key) {
  const value = getStorage(key);
  if (value === null) return [];
  try {
    return JSON.parse(value);
  } catch (error) {
    console.error(`В "${key}" лежит некорректный JSON`, error);
    return [];
  }
}

function setStorageJson(key, value) {
    setStorage(key, JSON.stringify(value))
}

export {
    getStorage,
    setStorage,
    getStorageJson,
    setStorageJson,
}