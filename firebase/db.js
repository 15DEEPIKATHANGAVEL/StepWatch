import { child, get, getDatabase, ref } from "firebase/database";
import firebaseApp from "./config";

const SensorDB = getDatabase(firebaseApp, process.env.EXPO_PUBLIC_FIREBASE_DATABASE_URL);

const fetchFromDB = async (path) => {
  try {
    const dbRef = ref(SensorDB);
    const snapshot = await get(child(dbRef, path));
  
    if (snapshot.exists()) {
      console.log(`Data from ${path}: ${snapshot.val()}`);
      return snapshot.val();
    } else {
      console.log("No data available at path:", path);
    }
  } catch (error) {
    console.error(`Error fetching data from ${path}: ${error}`);
  }
}

export const getSensorData = async (key) => {
  if(!key) {
    console.error("Sensor key is required.");
    return null;
  }

  const path = `Sensor/${key}`;
  return await fetchFromDB(path);
}