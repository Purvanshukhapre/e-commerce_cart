import { legacy_createStore as Store } from "redux";
import mainReducers from "./reducer";

const storeCartValue = Store(mainReducers);

export default storeCartValue;